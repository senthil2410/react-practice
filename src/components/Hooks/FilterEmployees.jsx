import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const FilterEmployee = () => {
    const [employee, setEmployee] = useState([]);
    const [searchType, setSearchType] = useState('name');
    const [searchParams, setSearchParams] = useSearchParams();

    const searchDept = searchParams.get('search') || '';
    const currentPage = parseInt(searchParams.get('page') || '1', 10);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const result = await axios('https://dummyjson.com/users');
                setEmployee(result.data.users);
            } catch (error) {
                console.error('Error Occured while fetching Users', error);
            }
        };
        fetchUsers();
    }, []);

    const filterEmployees = useMemo(() => {
        return employee.filter((emp) => {
            return searchType === 'department'
                ? emp?.company?.department?.toLowerCase().includes(searchDept.toLowerCase())
                : emp?.firstName?.toLowerCase().includes(searchDept.toLowerCase());
        });
    }, [searchDept, employee, searchType]);

    const Employees = useMemo(() => {
        const start = Math.ceil((currentPage - 1) * itemsPerPage);
        return filterEmployees.slice(start, start + itemsPerPage);
    }, [filterEmployees, currentPage]);

    const handlesearchChange = (e) => {
        const searchvalue = e.target.value;
        setSearchParams({ search: searchvalue, page: '1' });
    };

    const handleNext = () => {
        const totalPage = Math.ceil(filterEmployees.length / itemsPerPage);
        if (currentPage < totalPage) {
            setSearchParams({ search: searchDept, page: (currentPage + 1).toString() });
        }
    };

    const handlePrev = () => {
        if (currentPage > 1) {
            setSearchParams({ search: searchDept, page: (currentPage - 1).toString() });
        }
    };

    return (
        <div>
            <h1>Employee</h1>

            <input
                type='text'
                placeholder='Enter the search value'
                value={searchDept}
                onChange={handlesearchChange}
            />
            <select
                name='searchtype'
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
            >
                <option value='name' selected>
                    Name
                </option>
                <option value='department'>Dept</option>
            </select>

            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Deptartment</th>
                    </tr>
                </thead>

                <tbody>
                    {Employees.map((data) => (
                        <tr key={data.id}>
                            <td>{data.id}</td>
                            <td>{data.firstName}</td>
                            <td>{data.email}</td>
                            <td>{data.phone}</td>
                            <td>{data.company.department}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div>
                <button onClick={handlePrev} disabled={currentPage === 1}>
                    Previous
                </button>
                <span>
                    {currentPage} of {Math.ceil(filterEmployees.length / itemsPerPage)}
                </span>
                <button
                    onClick={handleNext}
                    disabled={currentPage >= Math.ceil(filterEmployees.length / itemsPerPage)}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default FilterEmployee;
