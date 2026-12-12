# Thêm / khoá giáo viên cho trang thống kê (thong-ke/) và trang giáo viên của từng bài.
# Tạo mã riêng, lưu mã băm vào giao-vien.json, commit và đẩy lên GitHub. Mã thật chỉ hiện trên màn hình này.
#   .\them-giao-vien.ps1 "Thầy Trần Trung Nghĩa"      → cấp mã (cấp lại nếu tên đã có)
#   .\them-giao-vien.ps1 -Khoa "Thầy Trần Trung Nghĩa" → khoá, mã cũ hết dùng được
param([string]$Ten, [switch]$Khoa)
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
Set-Location $PSScriptRoot
$file = Join-Path $PSScriptRoot "giao-vien.json"
if (-not $Ten) { $Ten = Read-Host "Họ tên giáo viên (ví dụ: Thầy Trần Trung Nghĩa; khoá thì gõ: -khoa Tên)" }
$Ten = $Ten.Trim()
if (-not $Ten) { Write-Host "Chưa nhập tên."; exit 1 }
$khoa = [bool]$Khoa
if ($Ten -match '^-khoa\s+(.+)$') { $khoa = $true; $Ten = $Matches[1].Trim() }

function Get-KhongDau([string]$s) {
  $d = $s.Normalize([Text.NormalizationForm]::FormD)
  $sb = New-Object Text.StringBuilder
  foreach ($c in $d.ToCharArray()) { if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($c) -ne 'NonSpacingMark') { [void]$sb.Append($c) } }
  return ($sb.ToString() -replace 'đ', 'd' -replace 'Đ', 'D')
}
function Get-Bam([string]$s) {
  $sha = [Security.Cryptography.SHA256]::Create()
  $b = $sha.ComputeHash([Text.Encoding]::UTF8.GetBytes("tin-thcs|" + $s))
  return -join ($b | ForEach-Object { $_.ToString("x2") })
}

$j = Get-Content $file -Raw -Encoding UTF8 | ConvertFrom-Json
$list = @($j.giaoVien | Where-Object { $_ })
$cu = @($list | Where-Object { $_.ten -eq $Ten })
$ma = $null
if ($khoa) {
  if (-not $cu.Count) { Write-Host "Không có giáo viên tên '$Ten' trong giao-vien.json."; exit 1 }
  foreach ($g in $cu) { $g | Add-Member -NotePropertyName khoa -NotePropertyValue $true -Force }
  $msg = "Khoá giáo viên: $Ten"
} else {
  $chu = "ABCDEFGHJKMNPQRSTUVWXYZ23456789".ToCharArray()
  $rng = New-Object Security.Cryptography.RNGCryptoServiceProvider
  $bytes = New-Object byte[] 6; $rng.GetBytes($bytes)
  $duoi = -join ($bytes | ForEach-Object { $chu[$_ % $chu.Length] })
  $ho = ((Get-KhongDau $Ten).ToUpper() -replace '[^A-Z ]', '').Trim().Split(' ')[-1]
  if (-not $ho) { $ho = "GV" }
  if ($ho.Length -gt 6) { $ho = $ho.Substring(0, 6) }
  $ma = "$ho-$duoi"
  $list = @($list | Where-Object { $_.ten -ne $Ten })
  $list += [pscustomobject]@{ ten = $Ten; h = (Get-Bam $ma); tao = (Get-Date -Format "yyyy-MM-dd") }
  $msg = $(if ($cu.Count) { "Cấp lại mã giáo viên: $Ten" } else { "Thêm giáo viên: $Ten" })
}
$j.giaoVien = $list
$json = $j | ConvertTo-Json -Depth 5
if (-not $list.Count) { $json = $json -replace '"giaoVien":\s*null', '"giaoVien": []' }
[IO.File]::WriteAllText($file, $json, (New-Object Text.UTF8Encoding($false)))

git add giao-vien.json
git commit -q -m $msg
git push -q
if ($LASTEXITCODE -ne 0) { Write-Host "Đẩy lên GitHub chưa được: kiểm tra mạng rồi chạy lệnh  git push  trong thư mục tin-thcs." -ForegroundColor Red }
else { Write-Host "Đã đẩy lên GitHub. Khoảng 1-5 phút sau mã có hiệu lực." -ForegroundColor Green }

if ($ma) {
  $tin = "Kính gửi $Ten,`r`nMã giáo viên của thầy/cô: $ma`r`n- Thống kê kế hoạch bài dạy: https://thanhluongst.github.io/tin-thcs/thong-ke/`r`n- Trang giáo viên của từng bài: đăng nhập bằng mã này (tên thầy/cô tự ghi vào sổ buổi dạy).`r`nVui lòng không chia sẻ mã cho người khác."
  Write-Host ""
  Write-Host "MÃ CỦA $Ten :  $ma" -ForegroundColor Yellow
  Write-Host ""
  Write-Host $tin
  try { Set-Clipboard -Value $tin; Write-Host "`r`n(Đã chép tin nhắn vào bộ nhớ tạm: dán vào Zalo để gửi.)" } catch {}
}
