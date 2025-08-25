export const handleError = (error: any) => {
  const message = error?.message || "Something went wrong";
  console.error(message);
  return message;
};
