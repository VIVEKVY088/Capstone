import SafeImage from './SafeImage';

const IngredientItem = ({ ingredient, checked, onToggle }) => {
  return (
    <tr className={checked ? 'ingredient-row selected' : 'ingredient-row'}>
      <td className="ingredient-check">
        <input
          type="checkbox"
          id={`ingredient-${ingredient._id}`}
          checked={checked}
          onChange={onToggle}
        />
      </td>
      <td className="ingredient-image-cell">
        <SafeImage
          src={ingredient.image}
          alt={ingredient.name}
          className="ingredient-image"
        />
      </td>
      <td className="ingredient-name-cell">
        <label htmlFor={`ingredient-${ingredient._id}`}>{ingredient.name}</label>
      </td>
      <td className="ingredient-price-cell">₹{ingredient.price}</td>
    </tr>
  );
};

export default IngredientItem;