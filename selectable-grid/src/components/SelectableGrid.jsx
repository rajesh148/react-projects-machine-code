import React, { useEffect } from "react";

const SelectableGrid = ({ rows, columns }) => {
  const [isMouseDown, setIsMouseDown] = React.useState(false);
  const [selectedBoxes, setSelectedBoxes] = React.useState([]);
  const gridRef = React.useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (gridRef.current && !gridRef.current.contains(event.target)) {
        setSelectedBoxes([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseDown = (boxNumber) => {
    setIsMouseDown(true);
    setSelectedBoxes([boxNumber]);
  };
  const handleMouseEnter = (boxNumber) => {
    if (isMouseDown) {
      const startBox = selectedBoxes[0];
      const endBox = boxNumber;

      const startRow = Math.floor((startBox - 1) / columns); // Math.floor(23 - 1 / 10) = 2
      const startCol = (startBox - 1) % columns; // (23 - 1) % 10 = 2
      const endRow = Math.floor((endBox - 1) / columns);
      const endCol = (endBox - 1) % columns;

      const minRow = Math.min(startRow, endRow);
      const maxRow = Math.max(startRow, endRow);
      const minCol = Math.min(startCol, endCol);
      const maxCol = Math.max(startCol, endCol);

      const newSelectedBoxes = [];

      if (startBox > endBox) {
        console.log("Start Box is greater than End Box");
        for (let row = maxRow; row >= minRow; row--) {
          for (let col = maxCol; col >= minCol; col--) {
            newSelectedBoxes.push(row * columns + col + 1); // Convert back to box number ex: (2 * 10) + 2 + 1 = 23
          }
        }
      } else {
        console.log("Start Box is less than End Box");
        for (let row = minRow; row <= maxRow; row++) {
          for (let col = minCol; col <= maxCol; col++) {
            newSelectedBoxes.push(row * columns + col + 1); // Convert back to box number ex: (2 * 10) + 2 + 1 = 23
          }
        }
      }

      //   for (let row = minRow; row <= maxRow; row++) {
      //     for (let col = minCol; col <= maxCol; col++) {
      //       newSelectedBoxes.push(row * columns + col + 1); // Convert back to box number ex: (2 * 10) + 2 + 1 = 23
      //     }
      //   }

      console.log("New Selected Boxes:", newSelectedBoxes);
      setSelectedBoxes(newSelectedBoxes);
    }
  };

  return (
    <div
      ref={gridRef}
      className="grid"
      style={{ "--rows": rows, "--cols": columns }}
      onMouseUp={handleMouseUp}
    >
      {[...Array(rows * columns).keys()].map((key) => (
        <div
          key={key}
          className={`box ${selectedBoxes.includes(key + 1) ? "selected" : ""}`}
          onMouseDown={() => handleMouseDown(key + 1)}
          onMouseEnter={() => handleMouseEnter(key + 1)}
        >
          {key + 1}
        </div>
      ))}
    </div>
  );
};

export default SelectableGrid;
