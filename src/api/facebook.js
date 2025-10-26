export const uploadToFacebook = async (imageUrl, message, accessToken) => {
    const userId = "me"; // Logged-in user
    const url = `https://graph.facebook.com/${userId}/photos`;
    
    const formData = new FormData();
    formData.append("url", imageUrl);
    formData.append("message", message);
    formData.append("access_token", accessToken);
  
    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });
  
      const data = await response.json();
      console.log("✅ Facebook Post Success:", data);
      return data.id; // Returns post ID
    } catch (error) {
      console.error("❌ Facebook Upload Failed:", error);
      return null;
    }
  };
  