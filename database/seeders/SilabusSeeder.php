<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB; // 1. Import DB
use App\Models\ElemenSilabus;      // 2. Import Model

class SilabusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Kosongkan tabel (cara ini aman untuk PostgreSQL & foreign key)
        // TRUNCATE CASCADE akan mengosongkan elemen_silabus dan semua
        // baris di tujuan_pembelajaran yang terhubung dengannya.
        DB::statement('TRUNCATE TABLE elemen_silabus RESTART IDENTITY CASCADE');

        // 2. Data yang akan kita masukkan (dari MOCK_DATA Anda)
        $data = [
            [
                'nama_elemen' => '1. Elemen Agama dan Budi Pekerti',
                'deskripsi' => 'Anak mengenali dan mempraktikkan nilai dan kewajiban ajaran agamanya...',
                'tujuan_pembelajaran' => [
                    ['deskripsi' => '1.1. Mengenal adanya Tuhan YME'],
                    ['deskripsi' => '1.2. Meniru gerakan beribadah'],
                    ['deskripsi' => '1.3. Mengucapkan doa-doa pendek'],
                ]
            ],
            [
                'nama_elemen' => '2. Elemen Jati Diri',
                'deskripsi' => 'Anak mengenali, mengekspresikan, dan mengelola emosi diri serta membangun hubungan sosial secara sehat...',
                'tujuan_pembelajaran' => [
                    ['deskripsi' => '2.1. Menyebutkan jenis-jenis emosi'],
                    ['deskripsi' => '2.2. Berempati'],
                    ['deskripsi' => '2.3. Mengekspresikan emosi'],
                    ['deskripsi' => '2.4. Mengelola emosi'],
                    ['deskripsi' => '2.5. Mau berbagi dengan teman'],
                ]
            ],
            [
                'nama_elemen' => '3. Elemen Literasi dan STEAM',
                'deskripsi' => 'Anak menunjukkan kemampuan mengenali dan memahami berbagai informasi, mengomunikasikan ide...',
                'tujuan_pembelajaran' => [
                    ['deskripsi' => '3.1. Menyimak instruksi sederhana'],
                    ['deskripsi' => '3.2. Bertanya jawab'],
                    ['deskripsi' => '3.3. Mengenal keaksaraan awal'],
                ]
            ]
        ];

        // 3. Looping dan masukkan data
        foreach ($data as $item) {

            // Buat Elemen (Parent)
            $elemen = ElemenSilabus::create([
                'nama_elemen' => $item['nama_elemen'],
                'deskripsi' => $item['deskripsi'],
            ]);

            // Siapkan data Tujuan Pembelajaran (Children)
            $tujuanData = $item['tujuan_pembelajaran'];

            // Masukkan data 'children' menggunakan relasi
            // Ini otomatis akan mengisi 'elemen_silabus_id'
            if (!empty($tujuanData)) {
                $elemen->tujuan_pembelajaran()->createMany($tujuanData);
            }
        }
    }
}
