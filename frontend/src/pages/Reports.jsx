import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
    { name: 'Jan', completed: 4, active: 2 },
    { name: 'Feb', completed: 3, active: 5 },
    { name: 'Mar', completed: 2, active: 6 },
    { name: 'Apr', completed: 6, active: 3 },
    { name: 'May', completed: 8, active: 2 },
];

const pieData = [
    { name: 'Completed', value: 400 },
    { name: 'In Progress', value: 300 },
    { name: 'Delayed', value: 100 },
    { name: 'Not Started', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Reports = () => {
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Project Reports & Analytics</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Project Completion Activity */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Project Activity</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={data}
                                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="active" fill="#8884d8" name="Active Projects" />
                                <Bar dataKey="completed" fill="#82ca9d" name="Completed Projects" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Task Status Distribution */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Task Distribution</h2>
                    <div className="h-80 flex justify-center items-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    label
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
                <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md">
                    <h3 className="text-3xl font-bold">24</h3>
                    <p className="opacity-80">Total Projects</p>
                </div>
                <div className="bg-green-500 text-white p-6 rounded-lg shadow-md">
                    <h3 className="text-3xl font-bold">12</h3>
                    <p className="opacity-80">Completed</p>
                </div>
                <div className="bg-yellow-500 text-white p-6 rounded-lg shadow-md">
                    <h3 className="text-3xl font-bold">8</h3>
                    <p className="opacity-80">In Progress</p>
                </div>
                <div className="bg-red-500 text-white p-6 rounded-lg shadow-md">
                    <h3 className="text-3xl font-bold">4</h3>
                    <p className="opacity-80">Overdue</p>
                </div>
            </div>

        </div>
    );
};

export default Reports;
