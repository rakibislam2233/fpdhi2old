import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Row, Col, Form, Select, DatePicker, Button, PageHeader, Descriptions } from 'antd';
import { setApiName, getTestApiMe, addTestSampleCalculation } from '../store/actions/test.api.action';



const DATA = [{
    'endpoint': '/api/me',
    'method': 'GET',
    'data': []
}, {
    'endpoint': '/api/organisationUnits?userOnly=true&fields=id,name,code,dataSets,displayName&filter=dataSets.id:eq:qlYSHtdGSh9&filter=name:like$:Union&paging=false',
    'method': 'GET',
    'data': []
}, {
    'endpoint': '/api/organisationUnits?userOnly=true&fields=id,name,code,dataSets,displayName&filter=displayName:like:(UH&FWC)&filter=displayName:like:(Rural Dispensary(RD))&filter=displayName:like:(Sadar Clinic)&filter=displayName:like:(MCH-FP Unit)&paging=false&rootJunction=OR',
    'method': 'GET',
    'data': []
}, {
    'endpoint': '/api/organisationUnits?userOnly=true&fields=id,name,code,displayName&filter=name:like$:Union&paging=false',
    'method': 'GET',
    'data': []
}, {
    'endpoint': '/api/dataValueSets',
    'method': 'POST',
    'data': {
        "dataSet": "qlYSHtdGSh9",
        "period": "201906",
        "orgUnitIdScheme": "code",
        "orgUnit": "1060213",
        "dataValues": [
            { "dataElement": "LKMyOgLJJFR", "categoryOptionCombo": "HllvX50cXC0", "value": "1" }
        ]
    }
}];

export class TestApiCriteriaForm extends Component {

    getMe = (endpoint, method, data) => {
        var pageHeader = endpoint;
        this.props.getTestApiMe(endpoint, method, data).then(() => {
            if (this.props.apiResponse.hasOwnProperty('organisationUnits')) {
                let csvContent = "";//data:text/csv;charset=utf-8,
                var l = this.props.apiResponse.organisationUnits;
                var o = [...l];
                o.forEach((rowArray) => {
                    let row = rowArray.code + "," + rowArray.id + '\r\n';
                    // let row = rowArray.join(",");
                    csvContent += row;// + "\r\n";
                });
                console.log(csvContent);
                this.props.addTestSampleCalculation(csvContent);
            }
        });
        this.props.setApiName(pageHeader);
    }

    render() {
        var apiList = DATA.map((element, index) => {
            return <Col key={index} className="gutter-row" style={{ marginBottom: '5px' }}>
                <div className="gutter-box">
                    <Button onClick={() => this.getMe(element.endpoint, element.method, element.data)}>
                        {element.endpoint}
                    </Button>
                </div>
            </Col>;
        });
        return (
            <div>
                <Row>
                    {apiList}
                </Row>
                <hr />
                <Row>
                    {this.props.apiName}
                </Row>
                <Row gutter={2}>
                    <Col span={12}>

                        <div style={{
                            height: 'auto',
                            maxHeight: '500px',
                            overflow: 'auto',
                            /*overflow-y: none;*/
                            backgroundColor: '#eeeeee'
                        }}>
                            <pre>{JSON.stringify(this.props.apiResponse, null, 2)}</pre>
                        </div>
                    </Col>
                    <Col span={12}>
                        <div style={{
                            height: 'auto',
                            maxHeight: '500px',
                            overflow: 'auto',
                            backgroundColor: '#eeeeee'
                        }}>
                            <pre>{JSON.stringify(this.props.sampleCalculation, null, 2)}</pre>
                        </div>
                    </Col>
                </Row>
            </div >
        )
    }
}

const mapStateToProps = (state) => ({
    apiName: state.testapireducer.apiName,
    apiResponse: state.testapireducer.apiResponse,
    sampleCalculation: state.testapireducer.sampleCalculation
})

const mapDispatchToProps = {
    setApiName, getTestApiMe, addTestSampleCalculation
}

export default connect(mapStateToProps, mapDispatchToProps)(TestApiCriteriaForm)
