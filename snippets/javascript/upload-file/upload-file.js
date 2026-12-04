const uploadFile = async (url, file, fieldName = "file", extraFields = {}) => {
  const formData = new FormData();
  formData.append(fieldName, file);
  Object.entries(extraFields).forEach(([key, value]) =>
    formData.append(key, value),
  );

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });
  if (!response.ok) throw new Error("Upload failed");
  return response.json();
};
