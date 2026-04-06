"use server";

import cloudinary from "@/lib/cloudinary";

export type UploadResult = {
  success: boolean;
  url?: string;
  error?: string;
};

export async function uploadImage(formData: FormData): Promise<UploadResult> {
  const file = formData.get("file") as File;

  if (!file) {
    return { success: false, error: "Không tìm thấy file ảnh." };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "miit_products",
          resource_type: "auto",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            resolve({ success: false, error: "Lỗi tải ảnh lên Cloudinary." });
          } else {
            resolve({ success: true, url: result?.secure_url });
          }
        }
      ).end(buffer);
    });
  } catch (error) {
    console.error("Upload process error:", error);
    return { success: false, error: "Đã có lỗi xảy ra trong quá trình xử lý ảnh." };
  }
}
