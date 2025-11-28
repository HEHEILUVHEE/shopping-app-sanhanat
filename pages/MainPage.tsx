import { View, Text, ScrollView, TouchableOpacity, Image, FlatList, StyleSheet } from 'react-native'
import React from 'react'
import { items } from '../data/items';
// ไม่มีการใช้ Lucid ตามที่คุณร้องขอ

// กำหนด Type สำหรับสินค้าเพื่อความชัดเจน
interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
    stock: number;
    features: string[];
}

const HomeScreen = ({ navigation }: any) => {

    const renderProductCard = ({ item: p }: { item: Product }) => (
        <TouchableOpacity 
            key={p.id} 
            // ล็อกความกว้างของ Card ไว้ที่ 50% และเว้นขอบ
            className='flex-1 mx-2 bg-white rounded-xl mb-5 overflow-hidden shadow-lg border border-gray-100'
            onPress={() => navigation.navigate('Detail', { product: p })}
        >
            {/* ส่วนรูปภาพ - ใช้ padding-top เพื่อจำลอง Aspect Ratio 1:1 */}
            <View className='bg-gray-100 overflow-hidden'> 
                <Image 
                    source={{ uri: p.image }} 
                    className='w-full h-40' // ล็อกความสูงตามเดิม แต่ควรใช้ Aspect Ratio จริงๆ
                    resizeMode='cover'
                />
            </View>

            {/* ส่วนรายละเอียด */}
            <View className='p-3'>
                {/* Category */}
                <View className='flex-row items-center mb-1'>
                    <Text className='text-xs text-indigo-500 font-medium'>
                        {p.category.toUpperCase()}
                    </Text>
                </View>

                {/* ชื่อสินค้า */}
                <Text 
                    className='text-base text-gray-800 font-bold mb-1'
                    numberOfLines={2}
                >
                    {p.name}
                </Text>

                {/* ราคา */}
                <Text className='text-xl text-red-600 font-extrabold mb-2'>
                    ฿{p.price.toLocaleString()}
                </Text>
                
                {/* สถานะคงเหลือ */}
                <View className={`rounded-full px-2 py-[2px] self-start ${p.stock > 10 ? 'bg-green-100' : 'bg-orange-100'}`}>
                    <Text className={`text-xs font-semibold ${p.stock > 10 ? 'text-green-700' : 'text-orange-700'}`}>
                        {p.stock > 0 ? `คงเหลือ ${p.stock} ชิ้น` : 'สินค้าหมด'}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View className='flex-1 bg-gray-50'>
            <FlatList
                data={items}
                renderItem={renderProductCard}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2} // แสดง 2 คอลัมน์
                contentContainerStyle={{ paddingHorizontal: 4, paddingVertical: 10 }} // เว้นขอบด้านข้างสำหรับ FlatList
                ListHeaderComponent={() => (
                    <View className='p-6 pt-0'>
                        {/* Header Section */}
                        <View className='mb-6'>
                            <Text className='text-5xl font-extrabold text-gray-900 mb-1'>ร้านค้า</Text>
                            <Text className='text-lg text-gray-500'>ค้นหาสินค้าเทคโนโลยีล่าสุดที่คุณต้องการ</Text>
                        </View>

                        {/* แบนเนอร์สินค้าแนะนำ */}
                        <View className='flex-row items-center bg-blue-600 rounded-2xl p-5 mb-8 shadow-xl shadow-blue-400'>
                            <View className='bg-white p-3 rounded-full mr-4'>
                                <Text className='text-blue-600 text-xl font-extrabold'>★</Text>
                            </View>
                            <View>
                                <Text className='text-xl font-extrabold text-white mb-1'>สินค้าแนะนำ 🚀</Text>
                                <Text className='text-sm text-blue-200'>ห้ามพลาด! อัพเดทไอเทมยอดนิยมประจำสัปดาห์</Text>
                            </View>
                        </View>
                        
                        {/* ส่วนแสดงสินค้าทั้งหมด */}
                        <Text className='text-2xl font-bold text-gray-800 mb-4'>
                            สินค้าทั้งหมด
                        </Text>
                    </View>
                )}
            />
        </View>
    )
}

export default HomeScreen