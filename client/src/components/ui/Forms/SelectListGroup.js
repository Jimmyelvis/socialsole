/*
  A reuseable selectlist component that can be used across the application
*/

import React from "react";
import classnames from "classnames";
import PropTypes from "prop-types";

// `ariaLabel` (optional) names selects that have no visible <label>; `className` adds a wrapper class for scoped styling.
const SelectListGroup = ({ name, value, error, info, onChange, options, ariaLabel, className }) => {
  const selectOptions = options.map(option => (
    <option key={option.label} value={option.value}>
      {option.label}
    </option>
  ));
  return (
    <div className={classnames("form-group", className)}>
      <select
        className={classnames("form-control form-control-lg", {
          "is-invalid": error
        })}
        name={name}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
      >
        {selectOptions}
      </select>
      {info && <small className="form-text text-muted">{info}</small>}
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

SelectListGroup.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  info: PropTypes.string,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.array.isRequired,
  ariaLabel: PropTypes.string,
  className: PropTypes.string
};

export default SelectListGroup;
