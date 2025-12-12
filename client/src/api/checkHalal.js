export const checkHalal = async (barcode) => {
  const res = await fetch(`http://localhost:5000/check?barcode=${barcode}`);
  return res.json();
};
