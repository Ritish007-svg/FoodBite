export const getNumericPrice=(nonNumber)=>
{
  return Number(String(nonNumber).replace(/[^0-9.]/g, ""));
};