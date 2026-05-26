exports.handler = async function(event) {
  const CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDX6AHTNjk66OSWRHO73dy3aBWFw9e2gJYfFAuETfN64XAVaZR23vIEROso-5Mp0OnHVAyOumQBxle/pub?gid=0&single=true&output=csv";
  try {
    const resp = await fetch(CSV);
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const text = await resp.text();
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-cache"
      },
      body: text
    };
  } catch(e) {
    return { statusCode: 500, body: "Error: " + e.message };
  }
};
