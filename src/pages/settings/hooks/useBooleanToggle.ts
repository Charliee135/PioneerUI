import {useCallback, useState} from 'react';

export const useBooleanToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(currentValue => !currentValue);
  }, []);

  const setToggleValue = useCallback((nextValue: boolean) => {
    setValue(nextValue);
  }, []);

  return {
    value,
    toggle,
    setValue: setToggleValue,
  };
};
