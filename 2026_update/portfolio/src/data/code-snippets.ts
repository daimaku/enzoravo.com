// code-snippets.ts — fragmentos de código para el widget de tipeo en /about.
// Cada visita muestra uno al azar (sin repetir el último, vía sessionStorage).
// Los filenames apuntan a proyectos personales públicos (NDA-safe).
//
// IMPORTANTE: estos snippets son representativos del stack profesional,
// NO son código real de empleadores bajo NDA.

export interface CodeSnippet {
  filename: string;
  language: 'csharp' | 'cpp' | 'sql' | 'vbnet';
  code: string;
}

export const codeSnippets: CodeSnippet[] = [
  // ══════════════════════════════════════════════════════════════
  // C# (.NET)
  // ══════════════════════════════════════════════════════════════
  {
    filename: 'saga-orchestrator.cs',
    language: 'csharp',
    code: `// Compensable saga: every step has its undo.
public async Task<Result> ExecuteAsync(
    OrderContext ctx,
    CancellationToken ct)
{
    var saga = new Saga<OrderContext>(ctx);

    saga.AddStep(
        forward:  c => _payments.Charge(c, ct),
        backward: c => _payments.Refund(c, ct));

    saga.AddStep(
        forward:  c => _inventory.Reserve(c, ct),
        backward: c => _inventory.Release(c, ct));

    return await saga.RunAsync(ct);
}`,
  },
  {
    filename: 'umbral-astral.cs',
    language: 'csharp',
    code: `// Modern C# pattern matching for tarot interpretations.
public string Interpret(TarotCard card) => card switch
{
    { Arcana: Major, Number: 0  } => "The Fool — beginnings.",
    { Arcana: Major, Number: 13 } => "Death — transformation.",
    { Suit: Cups,    Reversed: true }
        => $"{card.Name}, reversed: emotional blockage.",
    { Suit: Swords,  Number: > 7 }
        => $"{card.Name}: the mind under siege.",
    _ => $"{card.Name}: a quiet day."
};`,
  },

  // ══════════════════════════════════════════════════════════════
  // C++ (Unreal Engine)
  // ══════════════════════════════════════════════════════════════
  {
    filename: 'dynamic-map-loader.cpp',
    language: 'cpp',
    code: `// Loading a level from a plain-text manifest at runtime.
void UDynamicMapLoader::LoadFromFile(const FString& Path)
{
    FString Manifest;
    if (!FFileHelper::LoadFileToString(Manifest, *Path))
    {
        UE_LOG(LogMapLoader, Error, TEXT("Manifest not found: %s"), *Path);
        return;
    }

    TArray<FMapEntry> Entries;
    if (ParseManifest(Manifest, Entries))
    {
        for (const FMapEntry& E : Entries)
        {
            UGameplayStatics::LoadStreamLevel(
                this, E.LevelName, true, true, FLatentActionInfo());
        }
    }
}`,
  },
  {
    filename: 'health-bar-component.cpp',
    language: 'cpp',
    code: `// Replicated health with delegates for UI subscribers.
void UHealthComponent::ApplyDamage(float Amount, AActor* Causer)
{
    if (!GetOwner()->HasAuthority()) return;

    const float Previous = CurrentHealth;
    CurrentHealth = FMath::Max(0.f, CurrentHealth - Amount);

    OnHealthChanged.Broadcast(Previous, CurrentHealth, Causer);

    if (CurrentHealth <= 0.f && Previous > 0.f)
    {
        OnDeath.Broadcast(Causer);
    }
}`,
  },

  // ══════════════════════════════════════════════════════════════
  // MS SQL
  // ══════════════════════════════════════════════════════════════
  {
    filename: 'report-aggregator.sql',
    language: 'sql',
    code: `-- Daily revenue with running total over the month.
WITH DailyRevenue AS (
    SELECT
        CAST(o.CreatedAt AS DATE)        AS Day,
        SUM(o.Total)                     AS Revenue,
        COUNT(*)                         AS OrderCount
    FROM   dbo.Orders o
    WHERE  o.CreatedAt >= @MonthStart
      AND  o.CreatedAt <  @MonthEnd
      AND  o.Status     = 'Completed'
    GROUP BY CAST(o.CreatedAt AS DATE)
)
SELECT
    Day,
    Revenue,
    OrderCount,
    SUM(Revenue) OVER (ORDER BY Day) AS RunningTotal
FROM   DailyRevenue
ORDER BY Day;`,
  },
  {
    filename: 'astral-formatting.sql',
    language: 'sql',
    code: `-- Wraps highlighted ingredients in <b> tags for HTML output.
CREATE OR ALTER PROCEDURE astral.MagiaIngredientesFormating
    @Input NVARCHAR(MAX)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @Output NVARCHAR(MAX) = @Input;

    BEGIN TRY
        SELECT @Output = REPLACE(@Output,
            CONCAT('[[', Name, ']]'),
            CONCAT('<b>', Name, '</b>'))
        FROM   astral.Ingredients
        WHERE  Highlighted = 1;

        SELECT @Output AS FormattedHtml;
    END TRY
    BEGIN CATCH
        THROW;
    END CATCH
END`,
  },

  // ══════════════════════════════════════════════════════════════
  // VB.NET (Visual Basic .NET)
  // ══════════════════════════════════════════════════════════════
  {
    filename: 'inventory-importer.vb',
    language: 'vbnet',
    code: `' Bulk import of textile inventory from Excel.
Public Function ImportFromExcel(filePath As String) As ImportResult
    Dim result As New ImportResult()

    Try
        Using book As New XLWorkbook(filePath)
            Dim sheet = book.Worksheet(1)

            For Each row In sheet.RowsUsed.Skip(1)
                Dim sku As String = row.Cell(1).GetString()
                Dim qty As Integer = row.Cell(2).GetValue(Of Integer)()

                _repo.UpsertItem(sku, qty)
                result.Imported += 1
            Next
        End Using
    Catch ex As Exception
        result.Errors.Add(ex.Message)
    End Try

    Return result
End Function`,
  },
  {
    filename: 'report-generator.vb',
    language: 'vbnet',
    code: `' Generates a monthly sales report using DevExpress XtraReport.
Public Sub GenerateMonthlyReport(month As Date)
    Dim report As New XtraReport()
    Dim data = _service.GetSales(month)

    report.DataSource = data
    report.Bands.Add(BuildHeader(month))
    report.Bands.Add(BuildDetailBand())
    report.Bands.Add(BuildFooter(data))

    Using stream As New MemoryStream()
        report.ExportToPdf(stream)
        File.WriteAllBytes(BuildPath(month), stream.ToArray())
    End Using
End Sub`,
  },
];
