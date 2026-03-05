export const handler = async (e) => {

  const res = {
    statusCode: 200,
    body: JSON.stringify('Lambda Test!'),
  };
  return res;
};
