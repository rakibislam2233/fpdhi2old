// MIS5 CRITERIA SUBMIT
import React, { Component } from 'react';
import { connect } from 'react-redux';
import _ from 'underscore';
import { Row, Col, Select, Radio, Button, Form, DatePicker, BackTop } from 'antd';
import { Spin, Icon } from 'antd';
import { getD2uiReference } from '../../store/actions/d2ui.ref.action';
import { fetchZillas, fetchUpazillasByParent } from '../../store/actions/getgeo.action';
import { fetchMis5Data, setReportHeader, setMis5Data } from '../../store/actions/misform.action';
import Mis4ReportTable from '../@content/mis4table/Mis4ReportTable';
import {mis5Extractor} from '../../@utils/DataSerializer';
import { rejectSpecificWord } from '../../@utils/Utils';
import PrintBtn from '../@content/PrintBtn';

const Option = Select.Option;
const { MonthPicker } = DatePicker;
const FormItem = Form.Item;
const antIcon = <Icon type="loading" style={{ fontSize: 24 }} spin />;


class MisForm5CriteriaSubmit extends Component {
    constructor(props) {
        super(props);
        this.props.fetchZillas();
    }

    handleChangeZilla = (value) => {
        
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, fieldsValue) => {
            if (!err) {
                var period = fieldsValue['monthpicker'].format('YYYYMM'),
                    zillaName = _.pluck(_.where(this.props.getgeo.zilla, { id: fieldsValue['zilla'] }), 'name')[0],
                    zillaId = fieldsValue['zilla'],
                    month = fieldsValue['monthpicker'].format('MMMM-YYYY');

                    this.props.fetchUpazillasByParent(zillaId).then(()=>{
                        let upazilas = this.props.getgeo.upazilas;
                        this.props.fetchMis5Data(upazilas, period).then((d)=>{
                            // console.log(this.props.mis5aggr);
                            var mis5aggData = mis5Extractor(this.props.mis5aggr);
                            console.log(mis5aggData);
                            this.props.setMis5Data(mis5aggData,zillaName, month);
                        });
                    });
            }
        });
    }

    render() {
        const { getFieldDecorator } = this.props.form;
        return (
            <div>
                <div className="criteria-holder">
                    <Row type="flex" justify="center">
                        <Form layout="inline" onSubmit={this.handleSubmit}>
                            <FormItem label="জেলা">
                                {getFieldDecorator('zilla', {
                                    rules: [{ required: true, message: 'Please input your Zilla!' }],
                                })(
                                    <Select
                                        size='large'
                                        onChange={this.handleChangeZilla}
                                        style={{ width: 200 }}
                                    >
                                        {this.props.getgeo.zilla.map((e, i) => (<Option key={e.id}>{rejectSpecificWord(e.name, 'district')}</Option>))}
                                    </Select>
                                )}
                            </FormItem>

                            <FormItem label="মাস">
                                {getFieldDecorator('monthpicker', {
                                    rules: [{ required: true, message: 'Please input your Month!' }],
                                })(
                                    <MonthPicker format="MMMM-YYYY" />
                                )}
                            </FormItem>
                            <FormItem>
                                <Spin spinning={this.props.getgeo.loading} indicator={antIcon} />
                            </FormItem>
                            <FormItem>
                                <Button type="primary" htmlType="submit">View</Button>
                            </FormItem>
                        </Form>
                        <PrintBtn></PrintBtn>
                    </Row>
                </div>
                <hr />
                <Mis4ReportTable aggrdata={this.props.mis5FinalData} ngoaggrdata={[]} multisectoralaggrdata={[]}
                    zilla={this.props.mis5ZillaName} 
                    month={this.props.mis5Month} />
                    <BackTop />
            </div>
        );
    }
}

const WrappedMisForm5CriteriaSubmit = Form.create()(MisForm5CriteriaSubmit);


function mapStateToProps(state) {
    return {
        d2ui: state.d2ui,
        getgeo: state.getgeo,
        mis5aggr: state.misform4aggr.mis5aggrdata,
        mis5FinalData: state.misform4aggr.mis5FinalData,
        mis5ZillaName: state.misform4aggr.mis5ZillaName,
        mis5Month: state.misform4aggr.mis5Month
    };
}

export default connect(
    mapStateToProps, {
        getD2uiReference, fetchZillas, fetchUpazillasByParent, fetchMis5Data, setReportHeader, setMis5Data
    }
)(WrappedMisForm5CriteriaSubmit);