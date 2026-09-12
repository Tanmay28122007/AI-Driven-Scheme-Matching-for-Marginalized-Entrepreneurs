/**
 * Official 28 States and 8 Union Territories of the Republic of India
 * Standardized naming across MoSJE ArthSetu Financial OS
 */

export const ALL_28_INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
] as const;

export const UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
] as const;

export const ALL_STATES_AND_UTS = [
  ...ALL_28_INDIAN_STATES,
  ...UNION_TERRITORIES
] as const;

export type IndianState = typeof ALL_28_INDIAN_STATES[number];
export type UnionTerritory = typeof UNION_TERRITORIES[number];
export type IndianRegion = typeof ALL_STATES_AND_UTS[number];
