const SeparationPrice = (price: number) => {
  let newPrice = String(Math.round(price));
  const CategorizedPrice = newPrice.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return CategorizedPrice;
};
export default SeparationPrice;
