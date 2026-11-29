param(
  [Parameter(Mandatory)][string]$CueFile,
  [int]$Worker = 0,
  [int]$Workers = 1
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice.SelectVoice('Microsoft Zira Desktop')
$voice.Rate = -1
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$items = Get-Content -Raw -Encoding UTF8 -LiteralPath $CueFile | ConvertFrom-Json
$out = Join-Path (Split-Path $PSScriptRoot) 'public/course-audio'
$tempPcm = Join-Path ([IO.Path]::GetTempPath()) "atlas-scene-$PID.pcm"
try {
  for ($i=$Worker; $i -lt $items.Count; $i+=$Workers) {
    $item = $items[$i]
    $dir = Join-Path $out $item.lesson
    [IO.Directory]::CreateDirectory($dir) | Out-Null
    $file = Join-Path $dir "$($item.scene).mp3"
    $timing = Join-Path $dir "$($item.scene).json"
    if ((Test-Path $file) -and (Test-Path $timing)) { continue }
    $clip = [IO.File]::Create($tempPcm)
    $starts = @()
    try {
      foreach ($cue in $item.cues) {
        $starts += [Math]::Round($clip.Position / 44100, 3)
        $pcm = New-Object IO.MemoryStream
        try {
          $voice.SetOutputToAudioStream($pcm,$format)
          $voice.Speak($cue)
          $voice.SetOutputToNull()
          $pcm.Position = 0
          $pcm.CopyTo($clip)
        } finally { $pcm.Dispose() }
      }
    } finally { $clip.Dispose() }
    ffmpeg -nostdin -v error -y -f s16le -ar 22050 -ac 1 -i $tempPcm -codec:a libmp3lame -b:a 40k $file
    if ($LASTEXITCODE -ne 0) {throw "Encoding failed for $file"}
    [IO.File]::WriteAllText($timing,(ConvertTo-Json -InputObject $starts -Compress))
  }
} finally {
  $voice.Dispose()
  if (Test-Path $tempPcm) {Remove-Item -LiteralPath $tempPcm}
}
