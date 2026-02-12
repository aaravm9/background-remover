async function removeBg() {
  console.log("Button clicked");

  const fileInput = document.getElementById("imageInput");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select an image");
    return;
  }

  console.log("File selected:", file.name);

  const formData = new FormData();
  formData.append("file", file);

  console.log("Sending request...");

  try {
    const response = await fetch("http://127.0.0.1:8000/remove-bg", {
      method: "POST",
      body: formData
    });

    console.log("Response received:", response.status);

    const blob = await response.blob();
    console.log("Blob received");

    const url = URL.createObjectURL(blob);

    document.getElementById("resultImage").src = url;

    const link = document.getElementById("downloadLink");
    link.href = url;
    link.style.display = "block";

    console.log("Done");

  } catch (err) {
    console.error("FETCH ERROR:", err);
  }
}