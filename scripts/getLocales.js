const fs = require("fs");
const path = require("path");
const axios = require("axios"); // or any other HTTP client
require("dotenv").config();

async function fetchLocales() {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/setting?group=language`
    ); // Replace with your actual API
    const data = response?.data?.data || [];
    const locales = data.map((dt) => ({
      code: dt.key,
      label: dt.value,
      currency:
        dt.metadata?.filter((i) => i.key === "currency")[0]?.value || "",
    })); // Assuming your API returns an array of locale strings
    const localesCode = locales.map((i) =>
      i.code.toLowerCase().replace(/_/g, "-")
    );
    const configPath = path.resolve(__dirname, "../locales.json");
    // const configPathCode = path.resolve(__dirname, "../localesCode.json");

    fs.writeFileSync(configPath, JSON.stringify(locales, null, 2));
    console.log("Locales successfully fetched and written to locales.json");

    // Ensure messages folder exists
    const messagesDir = path.resolve(__dirname, "../messages");
    if (!fs.existsSync(messagesDir)) {
      fs.mkdirSync(messagesDir);
    }
    // Create empty [locale].json files if not exist
    localesCode.forEach((locale) => {
      const filePath = path.join(messagesDir, `${locale}.json`);
      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify({}, null, 2));
        console.log(`Created ${locale}.json`);
      }
    });
  } catch (error) {
    console.error("Error fetching locales:", error);
    // process.exit(1); // Exit with an error code if fetching fails
  }
}

fetchLocales();
