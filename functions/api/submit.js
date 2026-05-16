export async function onRequestPost(context) {
  const formData = await context.request.formData();

  const field1 = formData.get("field1") || "";
  const field2 = formData.get("field2") || "";

  const responseText =
    `Received POST data:\n` +
    `Field 1: ${field1}\n` +
    `Field 2: ${field2}\n`;

  return new Response(responseText, {
    status: 200,
    headers: { "Content-Type": "text/plain" }
  });
}

export function onRequestGet() {
  return new Response("Use POST to submit data.", { status: 405 });
}
