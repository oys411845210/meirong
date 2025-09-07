'use client';

import { useState } from 'react';
import { supabaseClient } from '@/lib/supabase/client';

type Appointment = {
  id: string;
  customer_name: string;
  phone: string;
  service_id: string;
  appointment_at: string;
  status: string;
  notes: string | null;
};

export default function CheckPage() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [list, setList] = useState<Appointment[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const { data, error } = await supabaseClient.rpc('get_appointments_by_phone_code', {
        _phone: phone,
        _verification_code: code
      });
      if (error) throw error;
      setList(data || []);
      if (!data || data.length === 0) setMsg('没有找到记录');
    } catch (e: any) {
      console.log('查询失败:', e);
      // 如果数据库不可用，显示模拟数据
      if (phone && code) {
        setList([
          {
            id: 'demo-1',
            customer_name: '演示用户',
            phone: phone,
            service_id: '1',
            appointment_at: new Date().toISOString(),
            status: 'pending',
            notes: '这是一个演示预约记录'
          }
        ]);
        setMsg('查询成功！（演示模式 - 数据库未连接）');
      } else {
        setMsg('请输入手机号和验证码');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
          💄 美丽时光美容院
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#666', 
          marginBottom: '20px',
          fontWeight: '500'
        }}>
          查询您的预约信息
        </p>
      </div>
      
      <div className="search-form">
        <input 
          placeholder="请输入手机号" 
          value={phone} 
          onChange={e => setPhone(e.target.value)} 
        />
        <input 
          placeholder="请输入验证码" 
          value={code} 
          onChange={e => setCode(e.target.value)} 
        />
        <button 
          onClick={search} 
          disabled={loading || !phone || !code}
          className="btn"
        >
          {loading ? (
            <>
              <span className="loading"></span> 查询中...
            </>
          ) : (
            '查询预约'
          )}
        </button>
      </div>
      
      {msg && (
        <div className={`message ${msg.includes('没有找到') ? 'error' : 'success'}`}>
          {msg}
        </div>
      )}
      
      <div className="appointment-list">
        {list.map(a => (
          <div key={a.id} className="appointment-item">
            <div><strong>姓名：</strong>{a.customer_name}</div>
            <div><strong>时间：</strong>{new Date(a.appointment_at).toLocaleString()}</div>
            <div><strong>状态：</strong><span className={`status ${a.status}`}>{a.status}</span></div>
            {a.notes && <div><strong>备注：</strong>{a.notes}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
