import className from 'classnames';
import { Link } from 'react-router-dom';

/**
 * Shared button.
 *
 * Optional `to` prop: when provided the component renders a react-router <Link>
 * with the same button classes instead of a <button>. Use it for navigation that
 * should look like a button, so a <button> is never nested inside a link.
 * Without `to` the behavior is unchanged.
 */
export const Button = ({
  children,
  primary,
  primaryDarker,
  secondary,
  success,
  warning,
  danger,
  outline,
  rounded,
  to,
  ...rest
}) => {
  const classes = className(
    'btn',
    {
      'btn-lightblue': primary,
      'btn-darkblue': primaryDarker,
      'border-red-500 bg-red-500 text-white': danger,
      'btn-rounded': rounded,
    },
    rest.className
  );

  if (to) {
    return (
      <Link {...rest} to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}

Button.propTypes = {
  checkVariationValue: ({ primary, secondary, success, warning, danger }) => {
    const count =
      Number(!!primary) +
      Number(!!secondary) +
      Number(!!warning) +
      Number(!!success) +
      Number(!!danger);

    if (count > 1) {
      return new Error(
        'Only one of primary, secondary, success, warning, danger can be true'
      );
    }
  },
};

