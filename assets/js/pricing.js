/** Tính giá dựa trên catalog, dùng chung logic giữa UI và backend tương ứng. */
export function calculateUnitPrice(product, selection = {}) {
  const size = product.options?.sizes?.find((option) => option.id === selection.sizeId) || product.options?.sizes?.[0];
  const selectedToppings = product.options?.toppings?.filter((topping) => (selection.toppingIds || []).includes(topping.id)) || [];
  return Number(product.price || 0) + Number(size?.price || 0) + selectedToppings.reduce((total, item) => total + Number(item.price || 0), 0);
}

export function normalizeSelection(product, selection = {}) {
  return {
    sizeId: product.options?.sizes?.some((item) => item.id === selection.sizeId) ? selection.sizeId : (product.options?.sizes?.[0]?.id || 'M'),
    sugar: product.options?.sugar?.includes(selection.sugar) ? selection.sugar : (product.options?.sugar?.[0] || ''),
    ice: product.options?.ice?.includes(selection.ice) ? selection.ice : (product.options?.ice?.[0] || ''),
    toppingIds: (selection.toppingIds || []).filter((id) => product.options?.toppings?.some((item) => item.id === id))
  };
}
