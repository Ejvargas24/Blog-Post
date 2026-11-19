import PropTypes from 'prop-types'
// eslint-disable-next-line react/prop-types
export function PostFilter({ field }) {
  return (
    <div>
      <label htmlFor={`filter-${field}`}>{field}: </label>
      <input type='text' name={`filter-${field}`} id={`filter-${field}`} />
    </div>
  )
}
PostFilter.proptypes = {
  field: PropTypes.string.isRequired,
}
