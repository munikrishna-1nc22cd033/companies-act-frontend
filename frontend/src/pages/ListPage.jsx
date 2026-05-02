import { useEffect, useState } from "react";
import api from "../services/api";
import Form from "../components/Form";

function ListPage() {
  const [data, setData] = useState([]);

  const loadData = async () => {
    try {
      const res = await api.get("/all");
      setData(res.data || []);
    } catch (err) {
      console.log("API Error:", err);
      setData([]); // prevent crash
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">
        Company List
      </h1>

      <Form refresh={loadData} />

      {data.length === 0 ? (
        <p className="text-gray-500">No Data Available</p>
      ) : (
        data.map((item, index) => (
          <div key={index} className="p-2 border mb-2">
            {item.companyName || "No Name"}
          </div>
        ))
      )}
    </div>
  );
}

export default ListPage;