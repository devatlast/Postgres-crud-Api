require ('dotenv').config();

const express = require('express');
const pool = require('./db');
const app = express();

app.use(express.json());
app.get('/',(req, res) =>{
    res.send('CRUD API Running');
});

app.get('/employees', async (rq, res) => {
    try{
        const result = await pool.query(
            'select * from employees'
        );
        res.json(result.rows);
    }catch (err) {
        console.error(err);
        res.status(500).json({error: 'Database error'});
    }
});
app.get('/projects', async (req,res) =>{
    const result = await pool.query(
        'select * from projects'
    );
    res.json(result.rows);
});

/*app.get('/products', async(req,res) => {
    const result = await pool.query(
        'select * from products'
    );
    res.json(result.rows);
});*/

app.get('/project_status', async(req,res)=> {
    const result = await pool.query(
        'select * from project_status'
    );
    res.json(result.rows);
});

app.get('/projects-details', async (req,res) => {
    const result = await pool.query(
        "select e.first_name||' '||e.last_name as employees, e.department,p.project_name,p.budget,ps.status,e.salary from employees e left join projects p on e.id = p.employee_id left join project_status ps on ps.project_id =p.project_id"
    );
    res.json(result.rows);
});

app.get('/completed-projects', async(req,res) => {
    const result = await pool.query(
        "select e.first_name||' '||e.last_name as fullname, e.department,p.project_name,p.budget,ps.status,e.salary from employees e left join projects p on e.id = p.employee_id left join project_status ps on ps.project_id =p.project_id where status = 'completed' order by id"
    );
    res.json(result.rows);
});

app.get('/pending-projects', async(req,res) => {
    const result = await pool.query(
        "select e.first_name||' '||e.last_name as employees, e.department,p.project_name,p.budget,ps.status,e.salary from employees e left join projects p on e.id = p.employee_id left join project_status ps on ps.project_id =p.project_id where status != 'completed' order by id"
    );
    res.json(result.rows);
});


app.post('/employees', async (req, res) => {
    try{
        const{
            first_name,
            last_name,
            department,
            salary,
            manager_id
     } = req.body;
        const result = await pool.query(
            `insert into employees (first_name,last_name,department,salary,manager_id) 
            values ($1,$2,$3,$4,$5) RETURNING *`
            [first_name,last_name,department,salary,manager_id]
        );
        res.status(201).json(result.rows[0]);
    }catch (err) {
        console.error(err);
        res.status(500).json({error:'Failed to create new employee'});
    }
});


app.delete('/employees/:id', async(req, res)=> {
    try{
        await pool.query(
            "delete from employees where id = $1",[req.params.id]
        );
        res.json({
            message:'Employee Delete'
        });
    }catch(err) {
        console.error(err);
        res.status(500).json({
            error: 'Failed to delete employees'
        });
    }
});







app.put('/employees/:id', async(req,res)=> {
    try{
        const{first_name} = req.body;
        const result = await pool.query(
            `update employees set first_name = $1 where employee_id = $2 RETURNING [first_name, req.params.id]`
        );
        res.json(result.rows[0]);
    }catch (err){
        console.error(err);
        res.status(500).json({
            error:'Failed to update employee'
        });
    }
});



app.listen(3000,() => {
    console.log('Server is running on port 3000');
});