import React, { Component } from 'react';
import { makeData, Logo, Tips } from "../@utils/Utils";

// Import React Table
import ReactTable from "react-table";
import "react-table/react-table.css";

class TestTable extends Component {
    constructor() {
        super();
        this.state = {
            data: makeData()
        };
    }
    render() {
        const { data } = this.state;
        console.log(data);
        return (
            <div>
                <ReactTable
                    data={data}
                    columns={[
                        {
                            Header: "ক্রমিক b¤^i"
                        },
                        {
                            Header: "ইউনিয়নের নাম"
                        },
                        {
                            Header: "মোট সক্ষম দম্পতির সংখ্যা"
                        },
                        {
                            Header: "খাবার বড়ি",
                            columns:[
                                {
                                    Header: "¯^vfvweK",
                                    columns:[
                                        {
                                            Header: "পুরাতন"
                                        },
                                        {
                                            Header: "নতুন"
                                        },
                                        {
                                            Header: "মোট"
                                        }
                                    ]
                                },
                                {
                                    Header: "প্রসব পরবর্তী",
                                    columns:[
                                        {
                                            Header: "পুরাতন"
                                        },
                                        {
                                            Header: "নতুন"
                                        },
                                        {
                                            Header: "মোট"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            Header: "Name",
                            columns: [
                                {
                                    Header: "First Name",
                                    columns:[
                                        {
                                            Header:"Inner First Name"
                                        }
                                    ]
                                },
                                {
                                    Header: "Last Name"
                                }
                            ]
                        },
                        {
                            Header: "Info",
                            columns: [
                                {
                                    Header: "Age"
                                },
                                {
                                    Header: "Status"
                                }
                            ]
                        },
                        {
                            Header: 'Stats',
                            columns: [
                                {
                                    Header: "Visits"
                                }
                            ]
                        }
                    ]}
                    defaultPageSize={10}
                    className="-striped -highlight"
                />
                <br />
                <Tips />
                <Logo />
            </div>
        );
    }
}

export default TestTable