import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/actions/filter";

function FilterButtons() {
  const dispatch = useDispatch();

  const current = useSelector((state) => state.filter);
  const filters = ["ALL", "COMPLETED", "PENDING"];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={f === current ? "active" : ""}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
