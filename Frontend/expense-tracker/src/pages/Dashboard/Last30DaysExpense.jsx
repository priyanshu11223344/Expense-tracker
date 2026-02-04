import React, { useState, useEffect } from 'react';
import { prepareExpenseBarChartData } from '../../utils/helper';
import CustomBarChart from '../../components/Charts/CustomBarChart';
const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // prepareExpenseBarChartData is expected to be a helper function
    const result = prepareExpenseBarChartData(data);
    // console.log(data)
    setChartData(result);

    return () => {};
  }, [data]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 30 Days Expenses</h5>
      </div>
      <CustomBarChart data={chartData}/>
      {/* Chart rendering logic would follow here */}
    </div>
  );
};

export default Last30DaysExpenses;