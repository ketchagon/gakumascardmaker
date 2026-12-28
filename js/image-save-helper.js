(() => {
  "use strict";

  function canvasToPngBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("画像を生成できませんでした。"));
      }, "image/png");
    });
  }

  function isMobileTouchDevice() {
    const userAgent = navigator.userAgent || "";
    return (
      /Android|iP(ad|hone|od)/.test(userAgent) ||
      (navigator.maxTouchPoints > 1 &&
        matchMedia("(pointer: coarse)").matches)
    );
  }

  function downloadBlob(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  // Opens the system share sheet. Returns false when files cannot be shared here.
  async function shareBlob(blob, fileName, text) {
    try {
      const files = [new File([blob], fileName, { type: "image/png" })];
      if (!navigator.share || !navigator.canShare?.({ files })) return false;
      const withText = { files, text };
      await navigator.share(text && navigator.canShare(withText) ? withText : { files });
      return true;
    } catch (error) {
      if (error?.name === "AbortError") return true;
      console.warn(error);
      return false;
    }
  }

  function canShareFiles(blob, fileName) {
    try {
      const files = [new File([blob], fileName, { type: "image/png" })];
      return Boolean(navigator.share && navigator.canShare?.({ files }));
    } catch {
      return false;
    }
  }

  function showImageOverlay(blob, fileName, shareText) {
    const url = URL.createObjectURL(blob);
    const overlay = document.createElement("div");
    overlay.className = "save-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
      <p>画像を長押しして<br>「写真に保存」を選んでください</p>
      <img src="${url}" alt="${fileName}">
      <div class="save-overlay-actions">
        <button type="button" data-save-close>閉じる</button>
        <button type="button" class="save-overlay-share" data-save-share hidden>共有</button>
      </div>`;

    const close = () => {
      overlay.remove();
      document.removeEventListener("keydown", onKeydown);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const onKeydown = (event) => {
      if (event.key === "Escape") close();
    };

    overlay.querySelector("[data-save-close]").addEventListener("click", close);
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", onKeydown);

    if (canShareFiles(blob, fileName)) {
      const shareButton = overlay.querySelector("[data-save-share]");
      shareButton.hidden = false;
      shareButton.addEventListener("click", () => shareBlob(blob, fileName, shareText));
    }

    document.body.appendChild(overlay);
  }

  async function saveCanvasAsPng(canvas, fileName, shareText) {
    const blob = await canvasToPngBlob(canvas);
    if (isMobileTouchDevice()) showImageOverlay(blob, fileName, shareText);
    else downloadBlob(blob, fileName);
  }

  // Phones only: computers post through X instead.
  async function shareCanvas(canvas, fileName, text) {
    if (!isMobileTouchDevice()) return false;
    return shareBlob(await canvasToPngBlob(canvas), fileName, text);
  }

  window.ImageSaveHelper = { saveCanvasAsPng, shareCanvas };
})();
