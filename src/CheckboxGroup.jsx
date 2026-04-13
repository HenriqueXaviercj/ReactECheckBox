import React from 'react';

const CheckboxGroup = ({ arr, padrao }) => {
  const [checkboxGroup, setCheckboxGroup] = React.useState(padrao ?? []);

  function handleChange({target}) {
    if (target.checked) {
      setCheckboxGroup([...checkboxGroup, target.value])
    } else {
      setCheckboxGroup(checkboxGroup.filter(item => item !== target.value));
    }
  }

  return (
    <div>
      {arr.map((item) => <label 
            key={item}
            style={{textTransform: 'capitalize'}}
            >
          <input
            type="checkbox"
            id={item}
            checked={checkboxGroup.includes(item)}
            value={item}
            onChange={handleChange}
          />
          {item}
        </label>
      )}
      {checkboxGroup.join(', ')}
    </div>
  );
};

export default CheckboxGroup;
