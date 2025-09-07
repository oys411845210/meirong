// 测试Supabase数据库连接的脚本
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://bnpshnpnynrunrxemesw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJucHNobnBueW5ydW5yeGVtZXN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcxNzAwNTUsImV4cCI6MjA3Mjc0NjA1NX0.V411l8hYYYn2dCt1Ux5AbcNBzGXUTnb-WB5LOFbQ070';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log('🔍 测试Supabase连接...');
  
  try {
    // 测试服务表
    const { data: services, error: servicesError } = await supabase
      .from('services')
      .select('*');
    
    if (servicesError) {
      console.error('❌ 服务表查询失败:', servicesError);
    } else {
      console.log('✅ 服务表查询成功:', services.length, '个服务');
      services.forEach(service => {
        console.log(`  - ${service.name} (${service.duration_minutes}分钟)`);
      });
    }
    
    // 测试预约表
    const { data: appointments, error: appointmentsError } = await supabase
      .from('appointments')
      .select('*');
    
    if (appointmentsError) {
      console.error('❌ 预约表查询失败:', appointmentsError);
    } else {
      console.log('✅ 预约表查询成功:', appointments.length, '个预约');
      appointments.forEach(appointment => {
        console.log(`  - ${appointment.customer_name} (${appointment.phone}) - ${appointment.status}`);
      });
    }
    
    // 测试创建预约
    const testCode = Math.floor(100000 + Math.random() * 900000).toString();
    const { data: newAppointment, error: createError } = await supabase.rpc('create_appointment', {
      _customer_name: '测试用户',
      _phone: '13900139000',
      _service_id: services[0].id,
      _appointment_at: new Date(Date.now() + 86400000).toISOString(),
      _notes: 'API测试预约',
      _verification_code: testCode
    });
    
    if (createError) {
      console.error('❌ 创建预约失败:', createError);
    } else {
      console.log('✅ 创建预约成功:', newAppointment.customer_name, '验证码:', testCode);
    }
    
  } catch (error) {
    console.error('❌ 连接测试失败:', error.message);
  }
}

testConnection();
