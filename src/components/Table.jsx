import React from 'react';

const Table = ({ titles, data, deleted }) => {

    if (!data || data.length === 0) {
        return <p>Нет данных для отображения</p>;
    }

    return (
        <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
            <tr>
                {titles.map((title, index) => (
                    <th key={index}>
                        {title[0]}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {data.map((row, rowIndex) => (
                <tr key={row.id || rowIndex}>
                    {titles.map((title, colIndex) => {
                        const propertyKey = title[1];
                        return (
                            <td key={colIndex} style={{ padding: '8px' }}>
                                {row[propertyKey] || '-'}
                            </td>
                        );
                    })}
                    <td className={'buttons'}>
                        <button className='primary-button' >Изменить</button>
                        <button onClick={()=>deleted(row.id)} className='primary-button' >Удалить</button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
};

export default Table;