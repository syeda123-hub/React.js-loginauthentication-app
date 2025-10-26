import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { year: "2012", users: 2, views: 1, likes: 3 },
  { year: "2014", users: 3, views: 2, likes: 2 },
  { year: "2016", users: 5, views: 4, likes: 4 },
  { year: "2018", users: 7, views: 3, likes: 5 },
  { year: "2020", users: 9, views: 5, likes: 8 },
];

export default function Analytics() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="users" stroke="#8884d8" />
      </LineChart>
    </ResponsiveContainer>
  );
}
