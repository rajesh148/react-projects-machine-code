import React, { useEffect, useState } from "react";
import Cell from "./Cell";

const AutoSelectGrid = ({ config }) => {
  const [order, setOrder] = useState([]);
  const [isDeactivating, setIsDeactivating] = useState(false);
  const intervalRef = React.useRef();

  useEffect(() => {
    const totalActive = config.flat(1).filter(Boolean).length;
    if (order.length === totalActive) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      const flatConfig = config.flat(1);
      const availableIndices = flatConfig
        .map((value, idx) => (value ? idx : null))
        .filter((idx) => idx !== null && !order.includes(idx));
      if (availableIndices.length === 0) return;
      const randomIdx =
        availableIndices[Math.floor(Math.random() * availableIndices.length)];
      activateCell(randomIdx);
    }, 500);

    return () => clearInterval(intervalRef.current);
  }, [order, config]);
  const activateCell = (index) => {
    // const newOrder = [...order, index];
    // setOrder(newOrder);
    // console.log(newOrder);

    // //deactivate
    // if (newOrder.length === config.flat(1).filter(Boolean).length) {
    //   deactivateCells();
    // }

    setOrder((prevOrder) => {
      // Prevent duplicate activation
      if (prevOrder.includes(index)) return prevOrder;
      const newOrder = [...prevOrder, index];

      // Deactivate when all are activated
      if (newOrder.length === config.flat(1).filter(Boolean).length) {
        deactivateCells();
      }
      return newOrder;
    });
  };

  const deactivateCells = () => {
    setIsDeactivating(true);
    const timer = setInterval(() => {
      setOrder((originalOrder) => {
        const newOrder = originalOrder.slice();
        newOrder.pop();
        if (newOrder.length === 0) {
          clearInterval(timer);
          setIsDeactivating(false);
        }

        return newOrder;
      });
    }, 300);
  };
  return (
    <div
      className="grid"
      style={{ gridTemplateColumns: `repeat(${config[0].length}, 1fr)` }}
    >
      {config
        .flat(1)
        .map((value, index) =>
          value ? (
            <Cell
              label={index + 1}
              key={index}
              filled={order.includes(index)}
              onClick={() => activateCell(index)}
              isDisabled={order.includes(index)}
            />
          ) : (
            <span key={index} />
          )
        )}
    </div>
  );
};

export default AutoSelectGrid;
