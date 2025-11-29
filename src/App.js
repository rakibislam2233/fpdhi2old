import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Layout, Table, Menu, Icon, Tabs } from 'antd';
import './App.css';
import './components/AppHeader';
import MisFormCriteriaSubmit from './components/MisFormCriteriaSubmit';
import MisForm4CriteriaSubmitAggr from './components/@submitform/MisForm4CriteriaSubmitAggr';
import MisForm5CriteriaSubmit from './components/@submitform/MisForm5CriteriaSubmit';
import MisForm5CriteriaSubmitAggr from './components/@submitform/MisForm5CriteriaSubmitAggr';
import ImportServiceStat from './components/ImportServiceStat';
import HeaderBarExample from '@dhis2/d2-ui-header-bar';
import 'antd/dist/antd.css';
import { HashRouter as Router, Route, Link } from 'react-router-dom';
import TestTable from './components/TestTable';
import DataTableCustom from './components/DataTableCustom';
import TestApiCriteriaForm from './components/TestApiCriteriaForm';
import { navbarToggle } from './store/actions/navbar.actions';
import { addD2uiReference, getD2uiReference, getD2Upazila } from './store/actions/d2ui.ref.action';
import { SS_IMPLEMENTED } from './@utils/SsImplemented';
// import { HeaderBar } from '@dhis2/ui';

const { Header, Sider, Content } = Layout;
const TabPane = Tabs.TabPane;


class App extends Component {

  constructor(props) {
    super(props);
  }
  componentDidMount() {
    this.props.addD2uiReference(this.props.d2).then((i, e) => {
      this.props.getD2uiReference();
      const uname = this.props.d2.currentUser.username;
      this.props.getD2Upazila();
      localStorage.setItem("custom_app_uname", uname);
    });
  }

  componentWillMount() {

  }

  toggle = () => {
    this.props.navbarToggle();
    console.log(typeof (process.env.REACT_APP_SS_ACTIVATE_DISTRICT));
  }

  render() {
    return (
      <div className="App">
        <HeaderBarExample d2={this.props.d2ui} />
        {/* <HeaderBar></HeaderBar> */}
        <Router>
          <div className="t-48">
            <Layout>
              <Sider
                trigger={null}
                collapsible
                collapsed={this.props.menuCollapsed}>
                <div className="logo" />
                <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
                  {/* <Menu.Item key="1">
                    <Icon type="read" />
                    <Link to="/mis4">MIS 4</Link>
                  </Menu.Item> */}
                  <Menu.Item key="2">
                    {/* <Icon type="read" /> */}
                    <Link to="/mis4auto">MIS 4 </Link>
                  </Menu.Item>
                  {/* <Menu.Item key="3">
                    <Icon type="read" />
                    <Link to="/mis5">MIS 5</Link>
                  </Menu.Item> */}
                  <Menu.Item key="4">
                    {/* <Icon type="read" /> */}
                    <Link to="/mis5auto">MIS 5 </Link>
                  </Menu.Item>
                  {this.props.userDataViewZillaCode && SS_IMPLEMENTED.includes(this.props.userDataViewZillaCode) &&
                    <Menu.Item key="5">
                      <Link to="/import-ss">Import from SS</Link>
                    </Menu.Item>
                  }
                </Menu>
              </Sider>
              <Layout>
                <Header style={{ background: '#fff', padding: 0 }}>
                  <Icon
                    className="trigger"
                    type={this.props.menuCollapsed ? 'menu-unfold' : 'menu-fold'}
                    onClick={this.toggle}
                  />
                </Header>
                <Content style={{ margin: '24px 16px', padding: 10, background: '#fff', minHeight: 280, overFlow: 'scroll' }}>
                  {/* <Mis4ReportTable /> */}
                  <Route exact path="/mis4" component={MisFormCriteriaSubmit} />
                  <Route exact path="/mis4auto" component={MisForm4CriteriaSubmitAggr} />
                  <Route exact path="/mis5" component={MisForm5CriteriaSubmit} />
                  <Route exact path="/mis5auto" component={MisForm5CriteriaSubmitAggr} />
                  {this.props.userDataViewZillaCode && SS_IMPLEMENTED.includes(this.props.userDataViewZillaCode) &&
                    <Route exact path="/import-ss" component={ImportServiceStat} />
                  }
                  <Route exact path="/test-api" component={TestApiCriteriaForm} />
                  <Route exact path="/test-table" component={TestTable} />
                  <Route exact path="/test-bootstrap-table" component={DataTableCustom} />
                </Content>
              </Layout>
            </Layout>
            <Route exact path="/test-table" component={TestTable} />
            <Route exact path="/test-bootstrap-table" component={DataTableCustom} />
          </div>
        </Router>

      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    menuCollapsed: state.navBar.toggleOpen,
    d2ui: state.d2ui,
    userDataViewZillaCode: state.d2ui.userDataViewZillaCode
  }
};

export default connect(mapStateToProps, { navbarToggle, addD2uiReference, getD2uiReference, getD2Upazila })(App);