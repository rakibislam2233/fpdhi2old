import React, { Component } from 'react';
import { Table, Tabs } from 'antd';
import MisReportHeader from '../MisReportHeader';
import {
    mis4columns_fp, mis4columns_reproductive_health, mis4columns_child_birth, mis4columns_death
    , mis4columns_patient_service, mis4columns_nutrition, mis4columns_fwa_fpi_service, mis4columns_other_service
    , mis4columns_csba, mis4columns_lmis
}
    from '../../reporttablecolumns/mis4columnsaggr';

const TabPane = Tabs.TabPane;

class Mis4ReportTableAggr extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div>
                {Object.keys(this.props.data).length > 0 && <MisReportHeader month={this.props.month} upazila={this.props.upazila instanceof Object && this.props.upazila[0].displayName} zilla={this.props.zilla}></MisReportHeader>}

                <Tabs defaultActiveKey="1" type="card">
                    <TabPane className="tab-text" tab="পরিবার পরিকল্পনা পদ্ধতি গ্রহণকারী" key="1">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_fp}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                    </TabPane>

                    <TabPane tab="প্রজনন স্বাস্থ্য সেবা" key="2">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_reproductive_health}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="শিশু (০-৫ বৎসর) সেবা" key="3">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_child_birth}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="জন্ম-মৃত্যু" key="4">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_death}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_death}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_death}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="সাধারণ রোগীর সেবা" key="5">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_patient_service}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="পুুষ্টি সেবা" key="6">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_nutrition}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="পরিবার কল্যাণ সহকারী এবং এফপিআই কর্তৃক প্রদত্ত সেবা কার্যক্রম" key="7">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_fwa_fpi_service}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="প্রাতিষ্ঠানিক ও অন্যান্য সেবা " key="8">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_other_service}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="সিএসবিএ কর্তৃক প্রদত্ত সেবার তথ্য(প্রজনন স্বাস্থ্য সেবা) " key="9">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_csba}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                    <TabPane tab="বিতরণ ও সম্পাদন বিষয়ক " key="10">
                        {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.data["govDataSet"]}
                            bordered
                            className="mistables"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.data["multiSectoralDataSet"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}

                        {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                            columns={mis4columns_lmis}
                            dataSource={this.props.data["ngoDataset"]}
                            bordered
                            className="mistables"
                            size="small"
                            rowKey="sl"
                            pagination={false}
                            scroll={{ x: 1000 }}
                        />}
                    </TabPane>
                </Tabs>
                <div style={{ position: "absolute", left: "-10000px" }}>
                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_fp}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_fp}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_fp}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_reproductive_health}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_reproductive_health}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_reproductive_health}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_child_birth}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_child_birth}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_child_birth}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_death}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_death}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_death}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_patient_service}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_patient_service}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_patient_service}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_nutrition}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_nutrition}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_nutrition}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_fwa_fpi_service}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_fwa_fpi_service}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_fwa_fpi_service}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_other_service}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_other_service}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_other_service}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_csba}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_csba}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_csba}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}


                    {this.props.data["govDataSet"] && this.props.data["govDataSet"].length > 0 && this.props.data["govDataSet"].length > 0 && <Table
                        columns={mis4columns_lmis}
                        dataSource={this.props.data["govDataSet"]}
                        bordered
                        className="mistablesprint"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["multiSectoralDataSet"] && this.props.data["multiSectoralDataSet"].length > 0 && this.props.data["multiSectoralDataSet"].length > 0 && <Table
                        columns={mis4columns_lmis}
                        dataSource={this.props.data["multiSectoralDataSet"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}

                    {this.props.data["ngoDataset"] && this.props.data["ngoDataset"].length > 0 && this.props.data["ngoDataset"].length > 0 && <Table
                        columns={mis4columns_lmis}
                        dataSource={this.props.data["ngoDataset"]}
                        bordered
                        className="mistablesprint"
                        size="small"
                        rowKey="sl"
                        pagination={false}
                        scroll={{ x: 1000 }}
                    />}
                </div>
            </div>
        );
    }
}
export default Mis4ReportTableAggr;