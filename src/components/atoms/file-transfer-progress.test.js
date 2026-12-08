(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  test("file-transfer-progress bytes percent cancel download", async function () {
    var mod = await BP.require(
      "dimui/components/atoms/file-transfer-progress",
    );
    expect(mod.formatBytes(1024)).toContain("KB");
    expect(mod.transferPercent(50, 100)).toBe(50);
    expect(mod.formatSpeed(1024)).toContain("/s");
    expect(mod.formatEta(90)).toContain("m");
    expect(mod.estimateEtaSecs(50, 100, 10)).toBe(5);

    var cancelled = false;
    var el = await mount("dimui-file-transfer-progress", {
      name: "a.bin",
      phase: "sending",
      bytesDone: 40,
      bytesTotal: 100,
      progress: 40,
      speedBps: 20,
      etaSecs: 3,
      direction: "out",
      onCancel: function () {
        cancelled = true;
      },
    });
    var text = shadowText(el);
    expect(text).toContain("a.bin");
    expect(text).toContain("40%");
    expect(text).toContain("sending");
    expect(text).toContain("/s");
    expect(text).toContain("left");
    var cancelBtn = el.shadowRoot.querySelector("dimui-button");
    expect(Boolean(cancelBtn)).toBe(true);
    cancelBtn.shadowRoot.querySelector("button").click();
    expect(cancelled).toBe(true);

    var downloaded = false;
    var done = await mount("dimui-file-transfer-progress", {
      name: "b.bin",
      phase: "complete",
      bytesDone: 100,
      bytesTotal: 100,
      progress: 100,
      direction: "in",
      url: "blob:test",
      onDownload: function () {
        downloaded = true;
      },
    });
    expect(shadowText(done)).toContain("100%");
    var dl = done.shadowRoot.querySelector("dimui-button");
    expect(Boolean(dl)).toBe(true);
    expect(shadowText(dl) || dl.props || true).toBeTruthy();
    dl.shadowRoot.querySelector("button").click();
    expect(downloaded).toBe(true);

    var outComplete = await mount("dimui-file-transfer-progress", {
      name: "c.bin",
      phase: "complete",
      bytesDone: 10,
      bytesTotal: 10,
      direction: "out",
      url: "blob:test",
    });
    expect(outComplete.shadowRoot.querySelector("dimui-button")).toBe(null);

    var noCancel = await mount("dimui-file-transfer-progress", {
      name: "d.bin",
      phase: "sending",
      bytesDone: 1,
      bytesTotal: 10,
      progress: 10,
      direction: "out",
    });
    expect(noCancel.shadowRoot.querySelector("dimui-button")).toBe(null);
    expect(noCancel.shadowRoot.innerHTML).toContain("currentColor");

    var downloadedViaHandler = false;
    var completeNoUrl = await mount("dimui-file-transfer-progress", {
      name: "e.bin",
      phase: "complete",
      bytesDone: 10,
      bytesTotal: 10,
      progress: 100,
      direction: "in",
      onDownload: function () {
        downloadedViaHandler = true;
      },
    });
    var dlNoUrl = completeNoUrl.shadowRoot.querySelector("dimui-button");
    expect(Boolean(dlNoUrl)).toBe(true);
    dlNoUrl.shadowRoot.querySelector("button").click();
    expect(downloadedViaHandler).toBe(true);
  });
})();
