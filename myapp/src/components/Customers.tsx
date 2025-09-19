import React from "react";
import {Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Paper,Typography,} from "@mui/material";
import { customers } from "../Data/FakeData";
const Customers: React.FC = () => {
  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Customers
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Country</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customers.map((c, index) => (
              <TableRow key={index} hover>
                <TableCell>{c.name}</TableCell>
                <TableCell>{c.email}</TableCell>
                <TableCell>{c.country}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};
export default Customers;
