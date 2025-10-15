import React from 'react';

export default function Taskform() {
    return (
        <form>
            <div>
                <input type="text" placeholder="Enter the task"/>
                <button type="submit">Add Task</button>
            </div>

            <div>
                <select>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>

                <select>
                    <option>General</option>
                    <option>Work</option>
                    <option>Personal</option>
                </select>
            </div>
        </form>
    )
};