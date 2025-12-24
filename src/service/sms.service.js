// sms.service.js
import axios from "axios";

export async function sendSms(phone, message) {
  try {
    const response = await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        route: "v3",
        sender_id: "TXTIND",
        message: message,
        language: "english",
        numbers: phone,
      },
      {
        headers: {
          authorization:
            "ySmPK5rBFlMea4xTO9iNdU2hGjVRtg318ou0Hcn6qZIJD7vEkXn9rhp0zoZJvbCRKxIFcBXl1VTdLmHQ",
        },
      }
    );

    console.log("SMS sent:", response.data);
    return true;
  } catch (err) {
    console.error("SMS Error:", err.response?.data || err.message);
    return false;
  }
}
