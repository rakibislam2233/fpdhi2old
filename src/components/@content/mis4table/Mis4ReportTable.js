import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Layout, Table, Menu, Icon, Tabs, Row, Col, Select, Radio, Button } from 'antd';
import {
    mis4columns_fp, mis4columns_reproductive_health, mis4columns_child_birth, mis4columns_death, mis4columns_patient_service
    , mis4columns_nutrition, mis4columns_fwa_fpi_service, mis4columns_other_service, mis4columns_csba, mis4columns_lmis
} from '../../reporttablecolumns/mis4columns';
import { RequestHandler } from '../../../@request/RequestHandler';
import _ from 'underscore';
import { mis4serializer } from '../../../@utils/DataSerializer';
import { rejectSpecificWord } from '../../../@utils/Utils';
import * as jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import MisReportHeader from '../MisReportHeader';

const TabPane = Tabs.TabPane;
const REACT_VERSION = React.version;
console.log("REACT_VERSION", REACT_VERSION);

class Mis4ReportTable extends Component {
    toggle = () => {
        this.setState({
            collapsed: !this.state.collapsed,
        });
    }

    constructor(props) {
        super(props);
        console.log(props);
        this.state = {
            data: this.props.aggrdata,
            collapsed: true
        };
    }

    render() {
        return (
            <div>
                <MisReportHeader month={this.props.month} upazila={rejectSpecificWord(this.props.upazila, 'upazila')}
                    zilla={rejectSpecificWord(this.props.zilla, 'district')}></MisReportHeader>

                <Tabs defaultActiveKey="1" type="card">
                    <TabPane className="tab-text" tab="পরিবার পরিকল্পনা পদ্ধতি গ্রহণকারী" key="1">
                        <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="প্রজনন স্বাস্থ্য সেবা" key="2">
                        <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>

                    <TabPane tab="শিশু (০-৫ বৎসর) সেবা" key="3">
                        <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="জন্ম-মৃত্যু" key="4">
                        <Table
                            columns={mis4columns_death}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_death}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_death}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="সাধারণ রোগীর সেবা" key="5">
                        <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="পুুষ্টি সেবা" key="6">
                        <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="পরিবার কল্যাণ সহকারী এবং এফপিআই কর্তৃক প্রদত্ত সেবা কার্যক্রম" key="7">
                        <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="প্রাতিষ্ঠানিক ও অন্যান্য সেবা " key="8">
                        <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="সিএসবিএ কর্তৃক প্রদত্ত সেবার তথ্য(প্রজনন স্বাস্থ্য সেবা)" key="9">
                        <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="বিতরণ ও সম্পাদন বিষয়ক" key="10">
                        <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.aggrdata}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />
                        {this.props.ngoaggrdata.length>0 && <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.ngoaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.multisectoralaggrdata.length>0 && <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.multisectoralaggrdata}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                </Tabs>
            </div>
        );
    }
}

// function mapStateToProps(state){
//     return {
//         data: state.misform4aggr.mis4aggrdata
//     };
// };
export default Mis4ReportTable;
// export default connect(mapStateToProps, {})(Mis4ReportTable);