"use client";

import { useState } from "react";
import axios from "axios";

export default function admin_dashboard () {
    const [category_name, set_category_name] = useState("");
    const [category_list, set_category_list] = useState([]);

    
    const create_category = async () => {
        const response = await axios.post('http://localhost:5000/api/category', {
            name: category_name
        });

        console.log(response);
        return response;
    }

    const get_category = async () => {
        const categories = await axios.get('http://localhost:5000/api/category');
        console.log(categories.data);

        set_category_list(categories.data.result);
    }

    const delete_category = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:5000/api/category/${id}`);
        
            console.log(response)
        }catch(e){
            
        }
    }


    const [uom_name, set_uom_name] = useState("");
    const [uom_list, set_uom_list] = useState([]);

    const create_uom = async () => {
        const response = await axios.post('http://localhost:5000/api/uom', {
            name: uom_name
        });

        console.log(response);


    }

    const get_uom = async () => {
        const categories = await axios.get('http://localhost:5000/api/uom');
        console.log(categories.data);

        set_uom_list(categories.data.result);
    }

    const delete_uom = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:5000/api/uom/${id}`);
        
            console.log(response)
        }catch(e){
            
        }
    }


    return (<>

        <form action="">
            <input type="text" name="category_name" onChange={(e) => {
                set_category_name(e.target.value)
            }}/>

            <button type="button" onClick={create_category}>submit</button>
        </form>
    
        <button onClick={get_category}>get category</button>

        <ul>
            {category_list.map(res => (<><li>{res.name} <button type="button" onClick={() => {delete_category(res.id)}}>Delete</button></li></>))}
        </ul>



<br /><br /><br />
        
        <form action="">
            <input type="text" name="category_name" onChange={(e) => {
                set_uom_name(e.target.value)
            }}/>

            <button type="button" onClick={create_uom}>submit</button>
        </form>
    
        <button onClick={get_uom}>get uom</button>

        <ul>
            {uom_list.map(res => (<><li>{res.name} <button type="button" onClick={() => {delete_uom(res.id)}}>Delete</button></li></>))}
        </ul>

    </>);
}