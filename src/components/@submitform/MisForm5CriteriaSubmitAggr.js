import React, { Component } from 'react';
import { connect } from 'react-redux';
import _ from 'underscore';
import { Row, Col, Select, Radio, Button, Form, DatePicker, BackTop } from 'antd';
import { Spin, Icon } from 'antd';
import { getD2uiReference } from '../../store/actions/d2ui.ref.action';
import { fetchZillaByUser, fetchUpazillasByParent } from '../../store/actions/getgeo.action';
import { fetchMIS5ReportMIS2, fetchMIS5ReportMIS3, setMis5DataAggr } from '../../store/actions/misform.action';
import Mis4ReportTable from '../@content/mis4table/Mis4ReportTableAggr';
import { rejectSpecificWord } from '../../@utils/Utils';
import PrintBtn from '../@content/PrintBtn';
const Option = Select.Option;
const { MonthPicker } = DatePicker;
const FormItem = Form.Item;
const antIcon = <Icon type="loading" style={{ fontSize: 24 }} spin />;


class MisForm5CriteriaSubmit extends Component {
    constructor(props) {
        super(props);
        this.props.fetchZillaByUser();
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, fieldsValue) => {
            if (!err) {
                var period = fieldsValue['monthpicker'].format('YYYYMM'),
                    zillaId = fieldsValue['zilla'];
                console.log(fieldsValue);
                this.props.fetchUpazillasByParent(zillaId).then(()=>{
                    Promise.all([this.props.fetchMIS5ReportMIS2(period, this.props.upazilas), this.props.fetchMIS5ReportMIS3(period, this.props.upazilas)]).then(()=>{
                        this.props.setMis5DataAggr(this.props.mis5ReportMIS2, this.props.mis5ReportMIS3, this.props.userZilla[0].displayName, fieldsValue['monthpicker'].format('MMMM-YYYY'));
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
                                        style={{ width: 200 }}
                                    >
                                        {this.props.userZilla.map((e, i) => (<Option key={e.id}>{rejectSpecificWord(e.displayName, 'district')}</Option>))}
                                    </Select>
                                )}
                            </FormItem>
                            <FormItem label="মাস">
                                {getFieldDecorator('monthpicker', {
                                    rules: [{ required: true, message: 'Please input your Month!' }],
                                })(
                                    <MonthPicker size='large' format="MMMM-YYYY" />
                                )}
                            </FormItem>
                            <FormItem>
                                <Spin spinning={this.props.loading} indicator={antIcon} />
                            </FormItem>
                            <FormItem>
                                <Button type="primary" htmlType="submit">View</Button>
                            </FormItem>
                        </Form>
                        <PrintBtn></PrintBtn>
                    </Row>
                </div>
                <hr />
                <Mis4ReportTable  month={this.props.mis5ReportFinal.period} zilla={this.props.mis5ReportFinal.zillaName} upazila="" data={{"govDataSet":this.props.mis5ReportFinal.mis5}} />
                <BackTop />
            </div>
        );
    }
}

const WrappedMisForm5CriteriaSubmit = Form.create()(MisForm5CriteriaSubmit);


function mapStateToProps(state) {
    return {
        d2ui: state.d2ui,
        userZilla: state.getgeo.userZilla,
        upazilas: state.getgeo.upazilas,
        loading: state.misform4aggr.loading,
        mis5ReportMIS2: state.misform4aggr.mis5ReportMIS2,
        mis5ReportMIS3: state.misform4aggr.mis5ReportMIS3,
        mis5ReportFinal: state.misform4aggr.mis5ReportFinal
    };
}

export default connect(
    mapStateToProps, {
        getD2uiReference, fetchZillaByUser, fetchUpazillasByParent, fetchMIS5ReportMIS2, fetchMIS5ReportMIS3, setMis5DataAggr
    }
)(WrappedMisForm5CriteriaSubmit);