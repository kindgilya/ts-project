import React, { useState } from "react";
import { Input } from "antd";

type TProps = {
  onFilterChange: (id: string) => void;
};

const ScootersFilters = ({ onFilterChange }: TProps) => {
  const [filterId, setFilterId] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilterId(event.target.value);
    onFilterChange(event.target.value);
  };

  return (
    <div>
      <Input
        placeholder="Введите ID самоката"
        value={filterId}
        onChange={handleChange}
        style={{ width: "200px", marginRight: 10 }}
      />
    </div>
  );
};

export default ScootersFilters;
