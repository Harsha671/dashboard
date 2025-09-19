import React from "react";
import { Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Paper,Typography,} from "@mui/material";
import {ledgers} from "../Data/FakeData";

const Ledger: React.FC = () => {
  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Ledger
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell><strong>Amount</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {ledgers.map((e, index) => (
              <TableRow key={index} hover>
                <TableCell>{e.date}</TableCell>
                <TableCell>{e.description}</TableCell>
                <TableCell
                  sx={{ color: e.amount.startsWith("-") ? "red" : "green", fontWeight: "bold",}}>
                  {e.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};
export default Ledger;
