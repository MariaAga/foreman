import { getValue, setValue } from '../../common/SessionStorage';

const NAV_STATE_KEY = `["navCollapsed","pinnedPath"]`;

export const getIsNavbarCollapsed = () => {
  const stored = getValue(NAV_STATE_KEY);
  return stored === null ? false : !!stored.navCollapsed;
};

export const setIsNavbarCollapsed = navCollapsed => {
  const stored = getValue(NAV_STATE_KEY) ?? {};
  setValue(NAV_STATE_KEY, { ...stored, navCollapsed });
};
