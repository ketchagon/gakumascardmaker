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

  function showImageOverlay(blob, fileName) {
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

    try {
      const file = new File([blob], fileName, { type: "image/png" });
      const shareButton = overlay.querySelector("[data-save-share]");
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        shareButton.hidden = false;
        shareButton.addEventListener("click", async () => {
          try {
            await navigator.share({ files: [file] });
          } catch (error) {
            if (error?.name !== "AbortError") console.warn(error);
          }
        });
      }
    } catch (error) {
      console.warn(error);
    }

    document.body.appendChild(overlay);
  }

  async function saveCanvasAsPng(canvas, fileName) {
    const blob = await canvasToPngBlob(canvas);
    if (isMobileTouchDevice()) showImageOverlay(blob, fileName);
    else downloadBlob(blob, fileName);
  }

  window.ImageSaveHelper = { saveCanvasAsPng };
})();
