export const handler = async (e) => {

  const body = JSON.parse(e.body);

  const name = body.name;
  const email = body.email;
  const message = body.message;

  console.log(name, email, message);

  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true })
  };
};


