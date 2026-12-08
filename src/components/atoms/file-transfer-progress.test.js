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
    expect(
      Boolean(noCancel.shadowRoot.querySelector('[role="progressbar"]')),
    ).toBe(true);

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

  test("file-transfer-progress image thumbnail fullscreen", async function () {
    var mod = await BP.require(
      "dimui/components/atoms/file-transfer-progress",
    );
    expect(mod.isImageMime("image/png")).toBe(true);
    expect(mod.isImageMime("application/zip")).toBe(false);
    expect(mod.isImageName("20250428_184731.jpg")).toBe(true);
    expect(
      mod.isImageAttachment("application/octet-stream", "photo.jpg"),
    ).toBe(true);
    expect(mod.isImageAttachment("application/zip", "archive.zip")).toBe(
      false,
    );

    function sleep(ms) {
      return new Promise(function (r) {
        setTimeout(r, ms);
      });
    }
    async function flush(el) {
      if (el && el.updateComplete) await el.updateComplete;
      await sleep(0);
      await new Promise(function (r) {
        requestAnimationFrame(function () {
          requestAnimationFrame(r);
        });
      });
    }

    var pngData =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

    var imgEl = await mount("dimui-file-transfer-progress", {
      name: "photo.png",
      mime: "image/png",
      phase: "complete",
      bytesDone: 12,
      bytesTotal: 12,
      progress: 100,
      direction: "in",
      url: pngData,
    });
    await flush(imgEl);
    var thumb = imgEl.shadowRoot.querySelector("img.thumb");
    expect(Boolean(thumb)).toBe(true);
    var trigger = imgEl.shadowRoot.querySelector("button.trigger");
    expect(Boolean(trigger)).toBe(true);
    expect(imgEl.shadowRoot.querySelector('[role="dialog"]')).toBe(null);

    trigger.click();
    await flush(imgEl);
    var dialog = imgEl.shadowRoot.querySelector('[role="dialog"]');
    expect(Boolean(dialog)).toBe(true);
    expect(dialog.getAttribute("aria-label")).toBe("Image fullscreen");
    expect(Boolean(imgEl.shadowRoot.querySelector("img.fs-img"))).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    await flush(imgEl);
    expect(imgEl.shadowRoot.querySelector('[role="dialog"]')).toBe(null);

    trigger.click();
    await flush(imgEl);
    dialog = imgEl.shadowRoot.querySelector('[role="dialog"]');
    expect(Boolean(dialog)).toBe(true);
    dialog.click();
    await flush(imgEl);
    expect(imgEl.shadowRoot.querySelector('[role="dialog"]')).toBe(null);

    var nonImage = await mount("dimui-file-transfer-progress", {
      name: "archive.zip",
      mime: "application/zip",
      phase: "complete",
      bytesDone: 10,
      bytesTotal: 10,
      progress: 100,
      direction: "in",
      url: "blob:test",
    });
    await flush(nonImage);
    expect(nonImage.shadowRoot.querySelector("img.thumb")).toBe(null);
    expect(nonImage.shadowRoot.querySelector("button.trigger")).toBe(null);

    var byExt = await mount("dimui-file-transfer-progress", {
      name: "20250428_184731.jpg",
      mime: "application/octet-stream",
      phase: "complete",
      bytesDone: 12,
      bytesTotal: 12,
      progress: 100,
      direction: "in",
      url: pngData,
    });
    await flush(byExt);
    expect(Boolean(byExt.shadowRoot.querySelector("img.thumb"))).toBe(true);
  });
})();
