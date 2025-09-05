'use client';

import Select from 'react-select';

// Default styles (you can customize or override via props)
const defaultStyles = {
  control: (provided, state) => ({
    ...provided,
    borderRadius: '4px',
    borderColor: state.isFocused ? '#f1b300' : '#4a4c5d',
    backgroundColor: '#4a4c5d',
    fontSize: '14px',
    fontWeight: '500',
    boxShadow: state.isFocused ? 'none' : '',
    ':hover': {
      borderColor: '#ABABAB',
    },
    '@media (max-width: 768px)': {
      borderRadius: '10px',
    },
  }),
  singleValue: provided => ({
    ...provided,
    color: '#fff',
    marginRight: 0,
  }),
  placeholder: provided => ({
    ...provided,
    fontSize: '14px',
    fontWeight: '400',
    textTransform: 'capitalize',
    color: '#8E8E8E',
  }),
  valueContainer: provided => ({
    ...provided,
    gap: '4px',
  }),
  indicatorSeparator: provided => ({
    ...provided,
    display: 'none',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isFocused ? '#f1b300' : 'white',
    color: state.isFocused ? '#191923' : '#191923',
    fontWeight: 500,
    boxShadow: state.isFocused ? 'none' : '',
    ':active': {
      backgroundColor: '#f1b300',
      color: '#191923',
    },
  }),
  multiValue: provided => ({
    ...provided,
    margin: '0',
    borderRadius: '4px',
    backgroundColor: '#E9E9E9',
  }),
  multiValueRemove: provided => ({
    ...provided,
    cursor: 'pointer',
    // "&:hover": {
    //   backgroundColor: "#f1b300",
    //   color: "red",
    // },
  }),
  multiValueLabel: provided => ({
    ...provided,
    display: '8px',
  }),
  menuList: provided => ({
    ...provided,
    padding: '0',
  }),
};

export default function CommonSelect({
  options = [],
  defaultValue = null,
  onChange,
  placeholder = 'Select...',
  isSearchable = false,
  instanceId = 'common-select',
  className = 'w-full',
  styles = {},
}) {
  return (
    <Select
      instanceId={instanceId}
      defaultValue={defaultValue}
      onChange={onChange}
      options={options}
      isSearchable={isSearchable}
      placeholder={placeholder}
      className={className}
      styles={{ ...defaultStyles, ...styles }}
    />
  );
}
