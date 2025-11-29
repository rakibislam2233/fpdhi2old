import React, { Component } from 'react';
import { Row, Col, Avatar } from 'antd';
import { rejectSpecificWord } from '../../@utils/Utils';
import logo from '../../images/fpi_logo.png';

class MisReportHeader extends Component {
    render() {
        if(this.props.upazila){

        }
        return (
            <div className="report-header">
                <Row>
                    <Col span={4}>
                        <div className="logo">
                            <p id="slogan">ছেলে হোক মেয়ে হোক,<br />দু'টি সন্তানই যথেষ্ট</p>
                            <Avatar shape="square" size={48} src='http://emis.icddrb.org:8080/emis-monitoringtools/resources/logo/Fpi_logo.png' />
                        </div>
                    </Col>
                    <Col span={16}>
                        <div>
                            <p className="form-header">
                                গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
                                <br />
                                পরিবার পরিকল্পনা অধিদপ্তর
                                <br />
                                পরিবার পরিকল্পনা, মা ও শিশু স্বাস্থ্য কার্যক্রমের মাসিক অগ্রগতির প্রতিবেদন
                            </p>
                            <p className="form-header">
                                মাসঃ {this.props.month}
                                <br />
                                {this.props.upazila && "উপজেলা/থানাঃ " + rejectSpecificWord(this.props.upazila, 'upazila')}
                                {this.props.zilla && "জেলাঃ " + rejectSpecificWord(this.props.zilla, 'district')}
                                <br />
                            </p>
                            <hr />
                        </div>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default MisReportHeader;