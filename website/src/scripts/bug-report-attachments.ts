const bytesPerMB = 1_000_000;
const bytesPerKB = 1000;

export const imageLimitMB = 2;
export const attachmentLimitMB = 10;

const imageLimit = imageLimitMB * bytesPerMB;
const attachmentLimit = attachmentLimitMB * bytesPerMB;

interface AttachmentFeedback {
  processing: string;
  unsupportedType: string;
  imageTooLarge: string;
  totalTooLarge: string;
  ready: string;
  selectionFailed: string;
}

async function compressImage(file: File): Promise<File> {
  if (file.size <= 256_000 || !["image/jpeg", "image/png"].includes(file.type)) {
    return file;
  }

  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return file;

    let smallest: Blob = file;
    for (const { maxEdge, quality } of [
      { maxEdge: 1920, quality: 0.82 },
      { maxEdge: 1280, quality: 0.68 },
    ]) {
      const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      const compressed = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/webp", quality);
      });
      if (compressed?.type === "image/webp" && compressed.size < smallest.size) {
        smallest = compressed;
      }
      if (smallest.size <= imageLimit) break;
    }

    if (smallest === file) return file;

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([smallest], `${baseName}.webp`, {
      type: smallest.type,
      lastModified: file.lastModified,
    });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}

export function setupBugReportAttachments(
  input: HTMLInputElement,
  status: HTMLElement,
  feedback: AttachmentFeedback,
  preview: HTMLElement,
  previewItem: HTMLTemplateElement,
) {
  const locale = document.documentElement.lang || undefined;
  const sizeFormat = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
  });
  const previewUrls = new Set<string>();
  const allowsVideo = input.accept.includes("video/*");
  let selection = 0;

  function clearPreview() {
    preview.hidden = true;
    preview.replaceChildren();
    for (const url of previewUrls) URL.revokeObjectURL(url);
    previewUrls.clear();
  }

  function renderPreview(files: File[]) {
    for (const file of files) {
      const item = previewItem.content.cloneNode(true) as DocumentFragment;
      const thumbnail = item.querySelector("img");
      const name = item.querySelector("[data-file-name]");
      const size = item.querySelector("[data-file-size]");
      if (!thumbnail || !name || !size) continue;

      name.textContent = file.name;
      size.textContent =
        file.size >= bytesPerMB
          ? `${sizeFormat.format(file.size / bytesPerMB)} MB`
          : `${sizeFormat.format(file.size / bytesPerKB)} KB`;

      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        previewUrls.add(url);
        thumbnail.addEventListener("error", () => {
          thumbnail.remove();
          if (previewUrls.delete(url)) URL.revokeObjectURL(url);
        }, { once: true });
        thumbnail.src = url;
      } else {
        thumbnail.remove();
      }

      preview.append(item);
    }
    preview.hidden = preview.childElementCount === 0;
  }

  input.addEventListener("change", async () => {
    const currentSelection = ++selection;
    const original = Array.from(input.files ?? []);
    clearPreview();
    input.setCustomValidity("");
    status.textContent = "";
    if (original.length === 0) return;

    input.setCustomValidity(feedback.processing);
    status.textContent = feedback.processing;

    const accepted: File[] = [];
    const messages: string[] = [];
    let totalSize = 0;

    for (const file of original) {
      const isImage = file.type.startsWith("image/");
      if (!isImage && !(allowsVideo && file.type.startsWith("video/"))) {
        messages.push(feedback.unsupportedType.replace("{file}", () => file.name));
        continue;
      }

      const prepared = isImage ? await compressImage(file) : file;
      if (currentSelection !== selection) return;

      if (isImage && prepared.size > imageLimit) {
        messages.push(feedback.imageTooLarge.replace("{file}", () => file.name));
      } else if (totalSize + prepared.size > attachmentLimit) {
        messages.push(feedback.totalTooLarge.replace("{file}", () => file.name));
      } else {
        accepted.push(prepared);
        totalSize += prepared.size;
      }
    }

    const filesChanged =
      accepted.length !== original.length || accepted.some((file, index) => file !== original[index]);
    if (filesChanged) {
      try {
        const transfer = new DataTransfer();
        for (const file of accepted) transfer.items.add(file);
        input.files = transfer.files;
      } catch {
        input.value = "";
        input.setCustomValidity("");
        status.textContent = feedback.selectionFailed;
        return;
      }
    }

    if (accepted.length > 0) {
      const size = sizeFormat.format(Math.max(0.01, totalSize / bytesPerMB));
      messages.push(feedback.ready.replace("{size}", size));
    }
    input.setCustomValidity("");
    status.textContent = messages.join("\n");
    renderPreview(accepted);
  });

  input.form?.addEventListener("reset", () => {
    selection++;
    clearPreview();
    input.setCustomValidity("");
    status.textContent = "";
  });
}
