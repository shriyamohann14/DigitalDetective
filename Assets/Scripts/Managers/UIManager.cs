using UnityEngine;

public class UIManager : MonoBehaviour
{
    [Header("Panels")]
    public GameObject mainMenuPanel;
    public GameObject hqPanel;
    public GameObject missionBoardPanel;
    public GameObject caseBriefPanel;
    public GameObject investigationPanel;
    public GameObject notebookPanel;
    public GameObject decisionPanel;
    public GameObject reportPanel;
    public GameObject rewardPanel;
    public GameObject settingsPanel;

    void Start()
    {
        ShowMainMenu();
    }

    void HideAllPanels()
    {
        mainMenuPanel.SetActive(false);
        hqPanel.SetActive(false);
        missionBoardPanel.SetActive(false);
        caseBriefPanel.SetActive(false);
        investigationPanel.SetActive(false);
        notebookPanel.SetActive(false);
        decisionPanel.SetActive(false);
        reportPanel.SetActive(false);
        rewardPanel.SetActive(false);
        settingsPanel.SetActive(false);
    }

    public void ShowMainMenu()
    {
        HideAllPanels();
        mainMenuPanel.SetActive(true);
    }

    public void ShowHQ()
    {
        HideAllPanels();
        hqPanel.SetActive(true);
    }

    public void ShowMissionBoard()
    {
        HideAllPanels();
        missionBoardPanel.SetActive(true);
    }

    public void ShowCaseBrief()
    {
        HideAllPanels();
        caseBriefPanel.SetActive(true);
    }

    public void ShowInvestigation()
    {
        HideAllPanels();
        investigationPanel.SetActive(true);
    }

    public void ShowNotebook()
    {
        HideAllPanels();
        notebookPanel.SetActive(true);
    }

    public void ShowDecision()
    {
        HideAllPanels();
        decisionPanel.SetActive(true);
    }

    public void ShowReport()
    {
        HideAllPanels();
        reportPanel.SetActive(true);
    }

    public void ShowReward()
    {
        HideAllPanels();
        rewardPanel.SetActive(true);
    }

    public void ShowSettings()
    {
        HideAllPanels();
        settingsPanel.SetActive(true);
    }
}